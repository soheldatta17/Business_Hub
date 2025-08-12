import React from 'react';
import { BarChart3, TrendingUp, Users, Building } from 'lucide-react';
import { Business } from '../types/Business';

interface AnalyticsProps {
  businesses: Business[];
}

const Analytics: React.FC<AnalyticsProps> = ({ businesses }) => {
  const analytics = {
    totalBusinesses: businesses.length,
    verifiedBusinesses: businesses.filter(b => b.status === 'verified').length,
    pendingBusinesses: businesses.filter(b => b.status === 'pending').length,
    byType: {
      manufacturing: businesses.filter(b => b.businessType === 'manufacturing').length,
      service: businesses.filter(b => b.businessType === 'service').length,
      trading: businesses.filter(b => b.businessType === 'trading').length,
    },
    byState: businesses.reduce((acc, business) => {
      acc[business.state] = (acc[business.state] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    recentRegistrations: businesses
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10)
  };

  const topStates = Object.entries(analytics.byState)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <BarChart3 className="w-4 h-4" />
          <span>Real-time data</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Businesses</p>
              <p className="text-3xl font-bold">{analytics.totalBusinesses}</p>
            </div>
            <Building className="w-8 h-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Verified</p>
              <p className="text-3xl font-bold">{analytics.verifiedBusinesses}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm">Pending</p>
              <p className="text-3xl font-bold">{analytics.pendingBusinesses}</p>
            </div>
            <Users className="w-8 h-8 text-yellow-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Success Rate</p>
              <p className="text-3xl font-bold">
                {analytics.totalBusinesses > 0 
                  ? Math.round((analytics.verifiedBusinesses / analytics.totalBusinesses) * 100)
                  : 0}%
              </p>
            </div>
            <BarChart3 className="w-8 h-8 text-purple-200" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Business Type Distribution */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Business Type Distribution</h3>
          <div className="space-y-4">
            {Object.entries(analytics.byType).map(([type, count]) => (
              <div key={type} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${
                    type === 'manufacturing' ? 'bg-blue-500' :
                    type === 'service' ? 'bg-green-500' : 'bg-yellow-500'
                  }`}></div>
                  <span className="text-sm font-medium text-gray-700 capitalize">{type}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">{count}</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        type === 'manufacturing' ? 'bg-blue-500' :
                        type === 'service' ? 'bg-green-500' : 'bg-yellow-500'
                      }`}
                      style={{
                        width: `${analytics.totalBusinesses > 0 ? (count / analytics.totalBusinesses) * 100 : 0}%`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top States */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Top States by Registration</h3>
          <div className="space-y-4">
            {topStates.map(([state, count], index) => (
              <div key={state} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-700">{index + 1}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-700">{state}</span>
                </div>
                <span className="text-lg font-semibold text-gray-900">{count}</span>
              </div>
            ))}
            {topStates.length === 0 && (
              <p className="text-gray-500 text-center py-8">No data available</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {analytics.recentRegistrations.map((business) => (
            <div key={business.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg">
              <div className={`w-2 h-8 rounded-full ${
                business.status === 'verified' ? 'bg-green-500' :
                business.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
              }`}></div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{business.name}</h4>
                <p className="text-sm text-gray-500">
                  {business.ownerName} • {business.city}, {business.state}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {new Date(business.createdAt).toLocaleDateString()}
                </p>
                <p className={`text-xs ${
                  business.status === 'verified' ? 'text-green-600' :
                  business.status === 'pending' ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {business.status}
                </p>
              </div>
            </div>
          ))}
          {analytics.recentRegistrations.length === 0 && (
            <p className="text-gray-500 text-center py-8">No recent activity</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;