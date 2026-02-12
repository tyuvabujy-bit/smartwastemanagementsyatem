import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Sidebar from '../../components/layout/Sidebar';
import StatsCard from '../../components/dashboard/StatsCard';
import RecentRequestsTable from '../../components/dashboard/RecentRequestsTable';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [requests] = useState([
    { id: 'REQ001', date: '2025-01-25', quantity: 12, status: 'completed', pickupDate: '2025-01-27' },
    { id: 'REQ002', date: '2025-01-20', quantity: 8.5, status: 'picked_up', pickupDate: '2025-01-22' },
    { id: 'REQ003', date: '2025-01-15', quantity: 15, status: 'assigned', pickupDate: '2025-01-28' },
  ]);

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar role="user" />
        <div className="flex-1">
          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
              <p className="text-gray-600">Welcome back! Here's your e-waste management summary.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <StatsCard
                title="Total Requests"
                value="12"
                icon="📋"
                color="blue"
                trend={25}
              />
              <StatsCard
                title="Completed"
                value="8"
                icon="✅"
                color="green"
                trend={15}
              />
              <StatsCard
                title="Total Quantity"
                value="145 kg"
                icon="⚖️"
                color="purple"
                trend={8}
              />
            </div>

            {/* Recent Requests */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Recent Requests</h2>
              <RecentRequestsTable
                requests={requests}
                onView={(id) => navigate(`/request-details/${id}`)}
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default UserDashboard;
