import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Sidebar from '../../components/layout/Sidebar';
import SearchBar from '../../components/dashboard/SearchBar';
import FilterDropdown from '../../components/dashboard/FilterDropdown';
import RequestTable from '../../components/admin/RequestTable';
import AssignRecyclerModal from '../../components/admin/AssignRecyclerModal';
import Pagination from '../../components/common/Pagination';

const ManageEwasteRequestsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [assignModal, setAssignModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [loading, setLoading] = useState(false);

  const [requests] = useState([
    { id: 'REQ001', userName: 'John Doe', date: '2025-01-25', quantity: 12, status: 'pending' },
    { id: 'REQ002', userName: 'Jane Smith', date: '2025-01-20', quantity: 8.5, status: 'assigned' },
    { id: 'REQ003', userName: 'Mike Johnson', date: '2025-01-15', quantity: 15, status: 'picked_up' },
    { id: 'REQ004', userName: 'Sarah Williams', date: '2025-01-10', quantity: 20, status: 'completed' },
  ]);

  const [recyclers] = useState([
    { id: 1, name: 'Green Recycling Inc.', completedRequests: 45 },
    { id: 2, name: 'EcoWaste Solutions', completedRequests: 32 },
    { id: 3, name: 'Tech Recyclers', completedRequests: 28 },
  ]);

  const filteredRequests = requests.filter(req => {
    const matchesSearch = req.id.includes(searchTerm.toUpperCase()) || 
                         req.userName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || req.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
  const displayedRequests = filteredRequests.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleAssignRecycler = async (data) => {
    setLoading(true);
    try {
      // Mock API call
      setTimeout(() => {
        setAssignModal(false);
        setSelectedRequest(null);
      }, 1500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar role="admin" />
        <div className="flex-1">
          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Manage E-Waste Requests</h1>
              <p className="text-gray-600">Review and assign all e-waste requests</p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <SearchBar onSearch={setSearchTerm} placeholder="Search requests..." />
                <FilterDropdown
                  label="Status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  options={[
                    { value: 'pending', label: 'Pending' },
                    { value: 'assigned', label: 'Assigned' },
                    { value: 'picked_up', label: 'Picked Up' },
                    { value: 'completed', label: 'Completed' },
                  ]}
                />
              </div>
            </div>

            {/* Requests Table */}
            <div className="bg-white rounded-lg shadow-md">
              <RequestTable
                requests={displayedRequests}
                onEdit={(id) => {
                  setSelectedRequest(requests.find(r => r.id === id));
                  setAssignModal(true);
                }}
                onView={() => {}}
              />
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        </div>
      </div>

      <AssignRecyclerModal
        isOpen={assignModal}
        onClose={() => setAssignModal(false)}
        onSubmit={handleAssignRecycler}
        recyclers={recyclers}
        loading={loading}
      />

      <Footer />
    </>
  );
};

export default ManageEwasteRequestsPage;
