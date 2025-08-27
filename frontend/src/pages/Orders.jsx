import React from 'react';

const Orders = () => {
  const orders = [
    {
      id: '12345',
      date: '2025-08-20',
      total: 179.97,
      status: 'Delivered',
      items: 3
    },
    {
      id: '12346',
      date: '2025-08-18',
      total: 99.99,
      status: 'Shipped',
      items: 1
    }
  ];

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered': return 'text-green-600 bg-green-100';
      case 'shipped': return 'text-blue-600 bg-blue-100';
      case 'processing': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold mb-8">My Orders</h1>
        
        {orders.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600 mb-4">You haven't placed any orders yet</p>
            <button className="btn btn-primary">Start Shopping</button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="card">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold">Order #{order.id}</h3>
                      <p className="text-gray-600">Placed on {order.date}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600">{order.items} items</p>
                      <p className="font-semibold">${order.total}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="btn btn-outline btn-sm">View Details</button>
                      <button className="btn btn-outline btn-sm">Track Order</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
