import React from 'react';

const SimpleApp = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ color: '#333' }}>SportsFit E-commerce</h1>
      <p>Frontend is working! ✅</p>
      <div style={{ marginTop: '20px' }}>
        <button style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', marginRight: '10px' }}>
          Shop Now
        </button>
        <button style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px' }}>
          Login
        </button>
      </div>
      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
        <h3>Quick Test Links:</h3>
        <ul>
          <li>Backend API: <a href="http://localhost:5001/api/health" target="_blank">http://localhost:5001/api/health</a></li>
          <li>Frontend: http://localhost:5176</li>
        </ul>
      </div>
    </div>
  );
};

export default SimpleApp;
