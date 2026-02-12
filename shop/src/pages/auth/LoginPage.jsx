import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import LoginForm from '../../components/auth/LoginForm';

const LoginPage = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-blue-600 mb-2">♻️</h1>
            <h2 className="text-2xl font-bold text-gray-800">Smart E-Waste</h2>
            <p className="text-gray-600 text-sm mt-2">Responsible E-Waste Recycling Management</p>
          </div>
          <LoginForm />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default LoginPage;
