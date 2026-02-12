import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import RegisterForm from '../../components/auth/RegisterForm';

const RegisterPage = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
        <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-blue-600 mb-2">♻️</h1>
            <h2 className="text-2xl font-bold text-gray-800">Create Your Account</h2>
            <p className="text-gray-600 text-sm mt-2">Join our sustainable e-waste recycling community</p>
          </div>
          <RegisterForm />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default RegisterPage;
