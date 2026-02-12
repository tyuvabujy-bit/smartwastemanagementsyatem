import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Sidebar from '../../components/layout/Sidebar';
import SearchBar from '../../components/dashboard/SearchBar';
import UserTable from '../../components/admin/UserTable';
import Pagination from '../../components/common/Pagination';
import ConfirmDialog from '../../components/common/ConfirmDialog';

const ManageRecyclersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const [recyclers] = useState([
    { id: 1, name: 'Green Recycling Inc.', email: 'info@greenrecycling.com', role: 'recycler', status: 'active' },
    { id: 2, name: 'EcoWaste Solutions', email: 'contact@ecowaste.com', role: 'recycler', status: 'active' },
    { id: 3, name: 'Tech Recyclers', email: 'support@techrecyclers.com', role: 'recycler', status: 'active' },
    { id: 4, name: 'Urban E-Waste', email: 'hello@urbanewaste.com', role: 'recycler', status: 'inactive' },
  ]);

  const filteredRecyclers = recyclers.filter(recycler => {
    return recycler.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           recycler.email.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredRecyclers.length / itemsPerPage);
  const displayedRecyclers = filteredRecyclers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleDelete = (id) => {
    setDeleteConfirm(null);
    // Handle deletion
  };

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar role="admin" />
        <div className="flex-1">
          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Manage Recyclers</h1>
              <p className="text-gray-600">View and manage all recycler partners</p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <SearchBar onSearch={setSearchTerm} placeholder="Search recyclers..." />
            </div>

            {/* Recyclers Table */}
            <div className="bg-white rounded-lg shadow-md">
              <UserTable
                users={displayedRecyclers}
                onEdit={(id) => {}}
                onDelete={(id) => setDeleteConfirm(id)}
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

      <ConfirmDialog
        isOpen={!!deleteConfirm}
        onConfirm={() => handleDelete(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
        title="Delete Recycler"
        message="Are you sure you want to delete this recycler partner?"
        isDangerous={true}
      />

      <Footer />
    </>
  );
};

export default ManageRecyclersPage;
