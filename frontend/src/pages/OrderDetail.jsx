import React from 'react';
import { useParams } from 'react-router-dom';

const OrderDetail = () => {
  const { id } = useParams();
  
  // Mock order data
  const order = {
    id: id,
    date: '2025-08-20',
    status: 'Delivered',
    total: 179.97,
    items: [
      { id: 1, name: 'Running Shoes', price: 129.99, quantity: 1 },
      { id: 2, name: 'Yoga Mat', price: 39.99, quantity: 1 },
      { id: 3, name: 'Water Bottle', price: 9.99, quantity: 1 }
    ],
    shipping: {
      address: '123 Main St, City, State 12345',
      method: 'Standard Shipping',
      tracking: 'TR123456789'
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold mb-8">Order Details</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card mb-6">
              <div className="p-6">
                <h2 className="text-2xl font-semibold mb-4">Order #{order.id}</h2>
                <p className="text-gray-600 mb-2">Placed on {order.date}</p>
                <p className="font-semibold text-green-600">{order.status}</p>
              </div>
            </div>
            
            <div className="card">
              <div className="p-6">
                <h3 className="font-semibold mb-4">Items Ordered</h3>
                <div className="space-y-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 py-4 border-b last:border-b-0">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
                      <div className="flex-1">
                        <h4 className="font-medium">{item.name}</h4>
                        <p className="text-gray-600">Quantity: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">${item.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="card">
              <div className="p-6">
                <h3 className="font-semibold mb-4">Order Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${(order.total - 9.99).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>$9.99</span>
                  </div>
                  <hr />
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>${order.total}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="card">
              <div className="p-6">
                <h3 className="font-semibold mb-4">Shipping Information</h3>
                <p className="text-gray-700 mb-2">{order.shipping.address}</p>
                <p className="text-gray-600 mb-2">{order.shipping.method}</p>
                <p className="font-medium">Tracking: {order.shipping.tracking}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
