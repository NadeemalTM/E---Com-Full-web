import React from 'react';

const Checkout = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold mb-8">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-6">Shipping Information</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="input" />
                <input type="text" placeholder="Last Name" className="input" />
              </div>
              <input type="email" placeholder="Email" className="input" />
              <input type="text" placeholder="Address" className="input" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="City" className="input" />
                <input type="text" placeholder="ZIP Code" className="input" />
              </div>
            </form>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-6">Order Summary</h2>
            <div className="card">
              <div className="p-6">
                <p>Order total: $179.97</p>
                <button className="btn btn-primary w-full mt-4">Place Order</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
