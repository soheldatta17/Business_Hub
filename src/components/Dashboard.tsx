import React from 'react';
import { Building, Users, CheckCircle, Clock, TrendingUp, Globe } from 'lucide-react';
import { Business } from '../types/Business';

interface DashboardProps {
  businesses: Business[];
}

const Dashboard: React.FC<DashboardProps> = ({ businesses }) => {
  const stats = {
    total: businesses.length,
    verified: businesses.filter(b => b.status === 'verified').length,
    pending: businesses.filter(b => b.status === 'pending').length,
    manufacturing: businesses.filter(b => b.businessType === 'manufacturing').length,
    service: businesses.filter(b => b.businessType === 'service').length,
    trading: businesses.filter(b => b.businessType === 'trading').length,
  };

  const statCards = [
    {
      title: 'Total Businesses',
      value: stats.total,
      icon: Building,
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      title: 'Verified',
      value: stats.verified,
      icon: CheckCircle,
      color: 'bg-green-500',
      textColor: 'text-green-600'
    },
    {
      title: 'Pending Verification',
      value: stats.pending,
      icon: Clock,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600'
    },
    {
      title: 'Manufacturing',
      value: stats.manufacturing,
      icon: Globe,
      color: 'bg-purple-500',
      textColor: 'text-purple-600'
    }
  ];

  const recentBusinesses = businesses.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className={`text-3xl font-bold ${stat.textColor} mt-2`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.color} rounded-lg p-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Business Type Distribution */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Business Type Distribution</h3>
          <div className="space-y-4">
            {[
              { label: 'Manufacturing', value: stats.manufacturing, color: 'bg-blue-500' },
              { label: 'Service', value: stats.service, color: 'bg-green-500' },
              { label: 'Trading', value: stats.trading, color: 'bg-yellow-500' }
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
                  <span className="text-sm font-medium text-gray-700">{item.label}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">{item.value}</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${item.color}`}
                      style={{
                        width: `${stats.total > 0 ? (item.value / stats.total) * 100 : 0}%`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Registrations */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Registrations</h3>
          <div className="space-y-4">
            {recentBusinesses.length > 0 ? (
              recentBusinesses.map((business) => (
                <div key={business.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    business.status === 'verified' ? 'bg-green-100' :
                    business.status === 'pending' ? 'bg-yellow-100' : 'bg-red-100'
                  }`}>
                    <Building className={`w-5 h-5 ${
                      business.status === 'verified' ? 'text-green-600' :
                      business.status === 'pending' ? 'text-yellow-600' : 'text-red-600'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{business.name}</h4>
                    <p className="text-sm text-gray-500">{business.city}, {business.state}</p>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    business.status === 'verified' ? 'bg-green-100 text-green-800' :
                    business.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {business.status}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-8">No businesses registered yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold mb-2">Welcome to BusinessHub</h3>
            <p className="text-blue-100">Manage and track business registrations with ease</p>
          </div>
          <div className="hidden md:block">
            <TrendingUp className="w-16 h-16 text-blue-200" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;