import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

const AboutPage = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold text-gray-800 mb-8">About Smart E-Waste Management</h1>

          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              At Smart E-Waste Management, our mission is to revolutionize the way electronic waste is handled. We believe in sustainable recycling practices that protect our environment and conserve valuable resources. Through technology and innovation, we connect individuals and businesses with certified recyclers to ensure responsible e-waste disposal.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">
              To create a world where e-waste is managed responsibly and sustainably, minimizing environmental impact while maximizing resource recovery. We envision a future where every discarded electronic device is properly recycled, reducing landfill waste and promoting circular economy principles.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Why E-Waste Matters</h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-2xl">📱</span>
                <div>
                  <strong>Growing Problem:</strong> Over 50 million tons of e-waste are generated globally each year
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">☠️</span>
                <div>
                  <strong>Environmental Hazard:</strong> E-waste contains toxic materials like lead, mercury, and cadmium
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">♻️</span>
                <div>
                  <strong>Resource Recovery:</strong> Proper recycling recovers valuable materials like gold, copper, and rare earth elements
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-lg text-blue-600 mb-2">🌍 Sustainability</h3>
                <p className="text-gray-700">Committed to environmentally responsible practices in every step</p>
              </div>
              <div>
                <h3 className="font-bold text-lg text-blue-600 mb-2">✅ Transparency</h3>
                <p className="text-gray-700">Complete transparency in our operations and recycling processes</p>
              </div>
              <div>
                <h3 className="font-bold text-lg text-blue-600 mb-2">🤝 Partnership</h3>
                <p className="text-gray-700">Strong partnerships with certified and trustworthy recyclers</p>
              </div>
              <div>
                <h3 className="font-bold text-lg text-blue-600 mb-2">💡 Innovation</h3>
                <p className="text-gray-700">Continuous innovation to improve our services and technology</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AboutPage;
