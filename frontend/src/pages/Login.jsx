import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, isAuthenticated, user } = useAuth();

  // Redirect if already logged in
  if (isAuthenticated) {
    console.log('User authenticated:', user); // Debug log
    // Route is configured as "/admin" (Dashboard component)
    return user?.role === 'admin' ? <Navigate to="/admin" replace /> : <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      console.log('Attempting login with:', { email, password }); // Debug log
      const response = await login(email, password);
      console.log('Login response:', response); // Debug log
      
      // Additional checks for successful login
      if (!response) {
        throw new Error('No response from server');
      }
      if (!response.token) {
        throw new Error('No token received');
      }
    } catch (err) {
      console.error('Login error:', err); // Debug log
      setError(err.response?.data?.message || err.message || 'Failed to log in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div className="max-w-md w-full">
        <div className="card">
          <div className="p-8">
            <h2 className="text-3xl font-bold text-center mb-8">Sign In</h2>
            
            {/* Sample Accounts Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-sm">
              <h3 className="font-semibold text-blue-900 mb-2">Sample Accounts:</h3>
              <div className="space-y-1">
                <div className="text-blue-800">
                  <strong>Admin:</strong> admin@gmail.com / 123456
                </div>
                <div className="text-blue-800">
                  <strong>User:</strong> user@gmail.com / 123456
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  required
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input"
                  required
                  disabled={loading}
                />
              </div>
              <button 
                type="submit" 
                className="btn btn-primary w-full"
                disabled={loading}
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>
            <p className="text-center mt-6">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary-600 hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
