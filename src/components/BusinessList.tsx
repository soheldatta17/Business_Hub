import React, { useState } from 'react';
import { Building, Phone, Mail, MapPin, Calendar, ExternalLink, RefreshCw } from 'lucide-react';
import { Business } from '../types/Business';
import { scrapingService } from '../services/scrapingService';

interface BusinessListProps {
  businesses: Business[];
  onRefresh: () => void;
}

const BusinessList: React.FC<BusinessListProps> = ({ businesses, onRefresh }) => {
  const [scrapingLoading, setScrapingLoading] = useState<string | null>(null);

  const handleScrapeData = async (business: Business) => {
    if (!business.udyamNumber) return;

    setScrapingLoading(business.id);
    try {
      await scrapingService.scrapeBusinessData(business.udyamNumber);
      onRefresh(); // Refresh the list to show updated data
    } catch (error) {
      console.error('Failed to scrape data:', error);
    } finally {
      setScrapingLoading(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (businesses.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
        <Building className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No businesses found</h3>
        <p className="text-gray-600 mb-6">Get started by registering your first business</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">
          Registered Businesses ({businesses.length})
        </h2>
        <button
          onClick={onRefresh}
          className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Refresh</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {businesses.map((business) => (
          <div key={business.id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {business.name}
                  </h3>
                  <p className="text-sm text-gray-600 capitalize">
                    {business.businessType} • {business.category}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(business.status)}`}>
                  {business.status}
                </span>
              </div>

              {/* Details */}
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <Building className="w-4 h-4 mr-2 text-gray-400" />
                  <span>{business.ownerName}</span>
                </div>

                <div className="flex items-center text-sm text-gray-600">
                  <Mail className="w-4 h-4 mr-2 text-gray-400" />
                  <a href={`mailto:${business.email}`} className="hover:text-blue-600 transition-colors">
                    {business.email}
                  </a>
                </div>

                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="w-4 h-4 mr-2 text-gray-400" />
                  <a href={`tel:${business.phone}`} className="hover:text-blue-600 transition-colors">
                    {business.phone}
                  </a>
                </div>

                <div className="flex items-start text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2 text-gray-400 mt-0.5" />
                  <span>{business.city}, {business.state} - {business.pincode}</span>
                </div>

                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                  <span>Registered on {formatDate(business.createdAt)}</span>
                </div>
              </div>

              {/* Registration Numbers */}
              {(business.udyamNumber || business.gstNumber) && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="space-y-2">
                    {business.udyamNumber && (
                      <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-600">
                          <span className="font-medium">Udyam:</span> {business.udyamNumber}
                        </div>
                        <button
                          onClick={() => handleScrapeData(business)}
                          disabled={scrapingLoading === business.id}
                          className="flex items-center space-x-1 text-xs text-blue-600 hover:text-blue-800 disabled:opacity-50"
                        >
                          {scrapingLoading === business.id ? (
                            <div className="animate-spin rounded-full h-3 w-3 border-b border-blue-600"></div>
                          ) : (
                            <ExternalLink className="w-3 h-3" />
                          )}
                          <span>Verify</span>
                        </button>
                      </div>
                    )}
                    {business.gstNumber && (
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">GST:</span> {business.gstNumber}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Scraped Data */}
              {business.scrapedData && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="bg-green-50 rounded-lg p-3">
                    <p className="text-xs text-green-700 font-medium mb-1">
                      Verification Status: {business.scrapedData.registrationStatus}
                    </p>
                    <p className="text-xs text-green-600">
                      Last updated: {formatDate(business.scrapedData.lastUpdated)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BusinessList;