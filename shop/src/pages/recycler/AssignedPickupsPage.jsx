import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Sidebar from '../../components/layout/Sidebar';
import SearchBar from '../../components/dashboard/SearchBar';
import FilterDropdown from '../../components/dashboard/FilterDropdown';
import EwasteCard from '../../components/ewaste/EwasteCard';
import Pagination from '../../components/common/Pagination';

const AssignedPickupsPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [pickups] = useState([
    { id: 'REQ001', date: '2025-01-25', quantity: 12, status: 'assigned', pickupDate: '2025-01-27', location: '123 Main St', categories: ['Electronics', 'Mobile'] },
    { id: 'REQ002', date: '2025-01-20', quantity: 8.5, status: 'picked_up', pickupDate: '2025-01-22', location: '456 Oak Ave', categories: ['Appliances'] },
    { id: 'REQ003', date: '2025-01-15', quantity: 15, status: 'completed', pickupDate: '2025-01-28', location: '789 Pine Rd', categories: ['Batteries', 'Electronics'] },
    { id: 'REQ004', date: '2025-01-10', quantity: 20, status: 'assigned', pickupDate: '2025-02-05', location: '321 Elm St', categories: ['Computers'] },
  ]);

  const filteredPickups = pickups.filter(req => {
    const matchesSearch = req.id.includes(searchTerm.toUpperCase()) || 
                         req.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || req.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredPickups.length / itemsPerPage);
  const displayedPickups = filteredPickups.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar role="recycler" />
        <div className="flex-1">
          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Assigned Pickups</h1>
              <p className="text-gray-600">View and manage your assigned e-waste pickups</p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <SearchBar onSearch={setSearchTerm} placeholder="Search by ID or location..." />
                <FilterDropdown
                  label="Status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  options={[
                    { value: 'assigned', label: 'Assigned' },
                    { value: 'picked_up', label: 'Picked Up' },
                    { value: 'completed', label: 'Completed' },
                  ]}
                />
              </div>
            </div>

            {/* Pickups Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {displayedPickups.map((pickup) => (
                <EwasteCard
                  key={pickup.id}
                  request={pickup}
                  onView={(id) => navigate(`/pickup-details/${id}`)}
                  onDelete={() => {}}
                />
              ))}
            </div>

            {displayedPickups.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No pickups found</p>
              </div>
            )}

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
      <Footer />
    </>
  );
};

export default AssignedPickupsPage;
