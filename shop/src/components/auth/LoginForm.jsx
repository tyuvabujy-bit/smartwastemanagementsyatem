import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthInput from './AuthInput';
import PasswordInput from './PasswordInput';
import Loader from '../common/Loader';

const LoginForm = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      try {
        // Mock API call
        setTimeout(() => {
          // Store mock user data
          const mockUser = {
            id: 1,
            name: formData.email.split('@')[0],
            email: formData.email,
            role: 'user',
          };
          localStorage.setItem('authToken', 'mock-token-' + Date.now());
          localStorage.setItem('currentUser', JSON.stringify(mockUser));
          navigate('/user-dashboard');
        }, 1500);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {loading && <Loader fullPage />}
      <AuthInput
        label="Email Address"
        type="email"
        placeholder="your@email.com"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        error={errors.email}
        required
      />
      <PasswordInput
        label="Password"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        error={errors.password}
        required
      />
      <Link to="/forgot-password" className="text-blue-600 hover:text-blue-800 text-sm">
        Forgot Password?
      </Link>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition disabled:opacity-50"
      >
        {loading ? 'Logging in...' : 'Login'}
      </button>
      <p className="text-center text-gray-600">
        Don't have an account?{' '}
        <Link to="/register" className="text-blue-600 hover:text-blue-800 font-semibold">
          Register here
        </Link>
      </p>
    </form>
  );
};

export default LoginForm;
