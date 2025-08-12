import React, { useState, useEffect } from 'react';
import { Building, Search, Plus, BarChart3, Users, FileText } from 'lucide-react';
import Dashboard from './components/Dashboard';
import BusinessForm from './components/BusinessForm';
import BusinessList from './components/BusinessList';
import Analytics from './components/Analytics';
import { Business } from './types/Business';
import { businessService } from './services/businessService';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadBusinesses();
  }, []);

  const loadBusinesses = async () => {
    try {
      setLoading(true);
      const data = await businessService.getAllBusinesses();
      setBusinesses(data);
    } catch (error) {
      console.error('Failed to load businesses:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBusinesses = businesses.filter(business =>
    business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    business.udyamNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddBusiness = async (businessData: Omit<Business, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newBusiness = await businessService.createBusiness(businessData);
      setBusinesses(prev => [newBusiness, ...prev]);
      setActiveTab('businesses');
    } catch (error) {
      console.error('Failed to add business:', error);
    }
  };

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'businesses', label: 'Businesses', icon: Building },
    { id: 'add-business', label: 'Add Business', icon: Plus },
    { id: 'analytics', label: 'Analytics', icon: FileText }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Building className="w-8 h-8 text-blue-600" />
                <h1 className="text-xl font-bold text-gray-900">BusinessHub</h1>
              </div>
            </div>
            
            {activeTab === 'businesses' && (
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search businesses..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation */}
        <nav className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-8">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === item.id
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Content */}
        <div className="space-y-8">
          {loading && activeTab !== 'add-business' ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <>
              {activeTab === 'dashboard' && <Dashboard businesses={businesses} />}
              {activeTab === 'businesses' && (
                <BusinessList 
                  businesses={filteredBusinesses} 
                  onRefresh={loadBusinesses}
                />
              )}
              {activeTab === 'add-business' && (
                <BusinessForm onSubmit={handleAddBusiness} />
              )}
              {activeTab === 'analytics' && <Analytics businesses={businesses} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;