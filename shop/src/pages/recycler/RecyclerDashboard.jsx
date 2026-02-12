import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Sidebar from '../../components/layout/Sidebar';
import StatsCard from '../../components/dashboard/StatsCard';
import RecentRequestsTable from '../../components/dashboard/RecentRequestsTable';

const RecyclerDashboard = () => {
  const navigate = useNavigate();
  const [pickups] = useState([
    { id: 'REQ001', date: '2025-01-25', quantity: 12, status: 'completed', pickupDate: '2025-01-27' },
    { id: 'REQ002', date: '2025-01-20', quantity: 8.5, status: 'picked_up', pickupDate: '2025-01-22' },
    { id: 'REQ003', date: '2025-01-15', quantity: 15, status: 'assigned', pickupDate: '2025-01-28' },
  ]);

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar role="recycler" />
        <div className="flex-1">
          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Recycler Dashboard</h1>
              <p className="text-gray-600">Manage your assigned e-waste pickup requests</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <StatsCard
                title="Assigned Pickups"
                value="8"
                icon="🚚"
                color="blue"
                trend={12}
              />
              <StatsCard
                title="Completed"
                value="45"
                icon="✅"
                color="green"
                trend={20}
              />
              <StatsCard
                title="Total Quantity"
                value="520 kg"
                icon="⚖️"
                color="purple"
                trend={18}
              />
            </div>

            {/* Recent Pickups */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Recent Pickups</h2>
              <RecentRequestsTable
                requests={pickups}
                onView={(id) => navigate(`/pickup-details/${id}`)}
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default RecyclerDashboard;
