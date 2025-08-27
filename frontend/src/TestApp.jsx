import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { SimpleAuthProvider } from './SimpleAuthContext.jsx';
import { SimpleCartProvider } from './SimpleCartContext.jsx';
import Home from './pages/Home.jsx';

const TestApp = () => {
  return (
    <SimpleAuthProvider>
      <SimpleCartProvider>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={
              <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-gray-800 mb-4">SportsFit E-commerce</h1>
                  <p className="text-gray-600 mb-8">Frontend is working! ✅</p>
                  <a href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                    Go to Home
                  </a>
                </div>
              </div>
            } />
          </Routes>
        </div>
      </SimpleCartProvider>
    </SimpleAuthProvider>
  );
};

export default TestApp;
