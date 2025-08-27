import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const stats = [
    { label: 'Total Orders', value: '1,234', change: '+12%' },
    { label: 'Total Revenue', value: '$45,678', change: '+8%' },
    { label: 'Total Products', value: '567', change: '+3%' },
    { label: 'Total Users', value: '2,890', change: '+15%' }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="card">
              <div className="p-6">
                <h3 className="text-sm font-medium text-gray-600 mb-2">{stat.label}</h3>
                <div className="flex items-end gap-2">
                  <span className="text-2xl font-bold">{stat.value}</span>
                  <span className="text-green-600 text-sm">{stat.change}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <Link to="/admin/add-product" className="btn btn-outline w-full block text-center">
                  Add New Product
                </Link>
                <Link to="/admin/orders" className="btn btn-outline w-full block text-center">
                  View Orders
                </Link>
                <Link to="/admin/users" className="btn btn-outline w-full block text-center">
                  Manage Users
                </Link>
                <button className="btn btn-outline w-full">View Reports</button>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
              <div className="space-y-3">
                {[1, 2, 3, 4].map((order) => (
                  <div key={order} className="flex justify-between items-center py-2 border-b last:border-b-0">
                    <div>
                      <p className="font-medium">Order #1234{order}</p>
                      <p className="text-sm text-gray-600">Customer Name</p>
                    </div>
                    <span className="text-green-600 font-medium">$99.99</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
