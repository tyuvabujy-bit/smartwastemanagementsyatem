import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Sidebar from '../../components/layout/Sidebar';
import StatsCard from '../../components/dashboard/StatsCard';
import ChartComponent from '../../components/dashboard/ChartComponent';

const ReportsAnalyticsPage = () => {
  const lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'E-Waste Requests',
        data: [65, 75, 78, 82, 88, 95],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.1,
      },
    ],
  };

  const barChartData = {
    labels: ['Electronics', 'Appliances', 'Batteries', 'Mobile Phones', 'Computers'],
    datasets: [
      {
        label: 'Quantity (kg)',
        data: [1200, 800, 650, 950, 1100],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(249, 115, 22, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(236, 72, 153, 0.8)',
        ],
      },
    ],
  };

  const doughnutChartData = {
    labels: ['Completed', 'In Progress', 'Pending', 'Cancelled'],
    datasets: [
      {
        data: [45, 25, 20, 10],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(249, 115, 22, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
      },
    ],
  };

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar role="admin" />
        <div className="flex-1">
          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Reports & Analytics</h1>
              <p className="text-gray-600">System statistics and performance metrics</p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <StatsCard title="Total Requests" value="1,245" icon="📋" color="blue" />
              <StatsCard title="Completed" value="562" icon="✅" color="green" />
              <StatsCard title="In Progress" value="435" icon="⏳" color="yellow" />
              <StatsCard title="Total Weight" value="8,540 kg" icon="⚖️" color="purple" />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Line Chart */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold mb-4">Requests Trend</h3>
                <ChartComponent type="line" data={lineChartData} />
              </div>

              {/* Doughnut Chart */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold mb-4">Request Status Distribution</h3>
                <ChartComponent type="doughnut" data={doughnutChartData} />
              </div>
            </div>

            {/* Bar Chart */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold mb-4">E-Waste by Category</h3>
              <ChartComponent type="bar" data={barChartData} />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ReportsAnalyticsPage;
