import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Sidebar from '../../components/layout/Sidebar';
import RequestStatusBadge from '../../components/ewaste/RequestStatusBadge';

const RequestDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const request = {
    id: 'REQ001',
    date: '2025-01-25',
    quantity: 12,
    status: 'completed',
    pickupDate: '2025-01-27',
    location: '123 Main Street, Springfield, IL 62701',
    categories: ['Electronics', 'Mobile Phones'],
    description: 'Old desktop computer, laptop, and mobile phones',
    recycler: 'Green Recycling Inc.',
    assignedDate: '2025-01-26',
    completedDate: '2025-01-27',
    notes: 'Items were successfully recycled',
  };

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar role="user" />
        <div className="flex-1">
          <div className="p-8">
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={() => navigate('/my-requests')}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition"
              >
                <FiArrowLeft /> Back to Requests
              </button>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              {/* Header */}
              <div className="flex justify-between items-start mb-6 pb-6 border-b">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">Request #{request.id}</h1>
                  <p className="text-gray-600">Created on {request.date}</p>
                </div>
                <RequestStatusBadge status={request.status} />
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Left Column */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">LOCATION</h3>
                    <p className="text-gray-800">{request.location}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">CATEGORIES</h3>
                    <div className="flex flex-wrap gap-2">
                      {request.categories.map((cat, i) => (
                        <span key={i} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">QUANTITY</h3>
                    <p className="text-gray-800 text-lg font-semibold">{request.quantity} kg</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">DESCRIPTION</h3>
                    <p className="text-gray-800">{request.description}</p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">ASSIGNED RECYCLER</h3>
                    <p className="text-gray-800">{request.recycler}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">PREFERRED PICKUP DATE</h3>
                    <p className="text-gray-800">{request.pickupDate}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">ASSIGNED DATE</h3>
                    <p className="text-gray-800">{request.assignedDate}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">COMPLETED DATE</h3>
                    <p className="text-gray-800">{request.completedDate}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-600 mb-2">NOTES</h3>
                    <p className="text-gray-800">{request.notes}</p>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="border-t pt-8">
                <h3 className="text-lg font-bold mb-6">TIMELINE</h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-3 h-3 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-gray-800">Request Created</p>
                      <p className="text-sm text-gray-600">{request.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-3 h-3 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-gray-800">Assigned to Recycler</p>
                      <p className="text-sm text-gray-600">{request.assignedDate}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-3 h-3 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-gray-800">Items Picked Up</p>
                      <p className="text-sm text-gray-600">2025-01-27</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-3 h-3 bg-green-600 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-gray-800">Completed</p>
                      <p className="text-sm text-gray-600">{request.completedDate}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default RequestDetailsPage;
