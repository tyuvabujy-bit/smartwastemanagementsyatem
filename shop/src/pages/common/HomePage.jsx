import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

const HomePage = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-800 mb-4">
                Smart E-Waste Management
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                Responsible recycling and management of electronic waste. Connect with certified recyclers and track your e-waste disposal sustainably.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link
                  to="/register"
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition"
                >
                  Get Started
                </Link>
                <Link
                  to="/about"
                  className="px-8 py-3 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold rounded-lg transition"
                >
                  Learn More
                </Link>
                <Link
                  to="/admin"
                  className="px-8 py-3 border-2 border-gray-300 text-gray-700 hover:bg-gray-100 font-bold rounded-lg transition"
                >
                  Admin
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="text-9xl">♻️</div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="bg-white py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Why Choose Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-blue-50 p-8 rounded-lg text-center">
                <div className="text-5xl mb-4">🌍</div>
                <h3 className="text-2xl font-bold mb-2">Eco-Friendly</h3>
                <p className="text-gray-600">Sustainable recycling practices to protect our environment</p>
              </div>
              <div className="bg-green-50 p-8 rounded-lg text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-2xl font-bold mb-2">Certified Recyclers</h3>
                <p className="text-gray-600">Trusted network of certified and verified recycling partners</p>
              </div>
              <div className="bg-purple-50 p-8 rounded-lg text-center">
                <div className="text-5xl mb-4">📊</div>
                <h3 className="text-2xl font-bold mb-2">Track & Report</h3>
                <p className="text-gray-600">Real-time tracking and comprehensive reports of your e-waste</p>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl mx-auto mb-4">1</div>
              <h3 className="font-bold text-lg mb-2">Register</h3>
              <p className="text-gray-600">Create an account as a user or recycler</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl mx-auto mb-4">2</div>
              <h3 className="font-bold text-lg mb-2">Submit Request</h3>
              <p className="text-gray-600">Create a new e-waste pickup request</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl mx-auto mb-4">3</div>
              <h3 className="font-bold text-lg mb-2">Get Assigned</h3>
              <p className="text-gray-600">Matched with a certified recycler</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl mx-auto mb-4">4</div>
              <h3 className="font-bold text-lg mb-2">Complete</h3>
              <p className="text-gray-600">Track pickup and get completion report</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-blue-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
            <p className="text-lg mb-8">Join thousands of users responsibly recycling e-waste</p>
            <Link
              to="/register"
              className="inline-block px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition"
            >
              Start Now
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default HomePage;
