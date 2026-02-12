import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Sidebar from '../../components/layout/Sidebar';
import RequestStatusBadge from '../../components/ewaste/RequestStatusBadge';
import StatusUpdateModal from '../../components/admin/StatusUpdateModal';

const PickupDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [statusModal, setStatusModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const pickup = {
    id: 'REQ001',
    date: '2025-01-25',
    quantity: 12,
    status: 'assigned',
    pickupDate: '2025-01-27',
    location: '123 Main Street, Springfield, IL 62701',
    categories: ['Electronics', 'Mobile Phones'],
    description: 'Old desktop computer, laptop, and mobile phones',
    userName: 'John Doe',
    userPhone: '+1 (555) 123-4567',
    userEmail: 'john.doe@email.com',
  };

  const handleStatusUpdate = async (data) => {
    setLoading(true);
    try {
      // Mock API call
      setTimeout(() => {
        setStatusModal(false);
      }, 1500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar role="recycler" />
        <div className="flex-1">
          <div className="p-8">
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={() => navigate('/assigned-pickups')}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition"
              >
                <FiArrowLeft /> Back to Pickups
              </button>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              {/* Header */}
              <div className="flex justify-between items-start mb-6 pb-6 border-b">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">Pickup #{pickup.id}</h1>
                  <p className="text-gray-600">Created on {pickup.date}</p>
                </div>
                <div className="flex gap-4">
                  <RequestStatusBadge status={pickup.status} />
                  <button
                    onClick={() => setStatusModal(true)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                  >
                    Update Status
                  </button>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Left Column - E-waste Details */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">PICKUP LOCATION</h3>
                    <p className="text-gray-800">{pickup.location}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">CATEGORIES</h3>
                    <div className="flex flex-wrap gap-2">
                      {pickup.categories.map((cat, i) => (
                        <span key={i} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">QUANTITY</h3>
                    <p className="text-gray-800 text-lg font-semibold">{pickup.quantity} kg</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">DESCRIPTION</h3>
                    <p className="text-gray-800">{pickup.description}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">PREFERRED PICKUP DATE</h3>
                    <p className="text-gray-800">{pickup.pickupDate}</p>
                  </div>
                </div>

                {/* Right Column - User Details */}
                <div className="space-y-6 bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-bold text-gray-800">CUSTOMER INFORMATION</h3>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-600 mb-2">NAME</h4>
                    <p className="text-gray-800">{pickup.userName}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-600 mb-2">EMAIL</h4>
                    <p className="text-gray-800">{pickup.userEmail}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-600 mb-2">PHONE</h4>
                    <p className="text-gray-800">{pickup.userPhone}</p>
                  </div>

                  <div className="pt-4 border-t">
                    <a href={`tel:${pickup.userPhone}`} className="inline-block px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition">
                      Call Customer
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <StatusUpdateModal
        isOpen={statusModal}
        onClose={() => setStatusModal(false)}
        onSubmit={handleStatusUpdate}
        currentStatus={pickup.status}
        loading={loading}
      />

      <Footer />
    </>
  );
};

export default PickupDetailsPage;
