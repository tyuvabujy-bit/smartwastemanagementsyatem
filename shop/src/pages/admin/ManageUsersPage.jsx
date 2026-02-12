import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Sidebar from '../../components/layout/Sidebar';
import SearchBar from '../../components/dashboard/SearchBar';
import FilterDropdown from '../../components/dashboard/FilterDropdown';
import UserTable from '../../components/admin/UserTable';
import Pagination from '../../components/common/Pagination';
import ConfirmDialog from '../../components/common/ConfirmDialog';

const ManageUsersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const [users] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'recycler', status: 'active' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'user', status: 'active' },
    { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', role: 'recycler', status: 'inactive' },
    { id: 5, name: 'Tom Brown', email: 'tom@example.com', role: 'user', status: 'active' },
    { id: 6, name: 'Lisa Davis', email: 'lisa@example.com', role: 'recycler', status: 'active' },
  ]);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = !roleFilter || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const displayedUsers = filteredUsers.slice(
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
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Manage Users</h1>
              <p className="text-gray-600">View and manage all system users</p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <SearchBar onSearch={setSearchTerm} placeholder="Search users..." />
                <FilterDropdown
                  label="Role"
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  options={[
                    { value: 'user', label: 'User' },
                    { value: 'recycler', label: 'Recycler' },
                  ]}
                />
              </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-lg shadow-md">
              <UserTable
                users={displayedUsers}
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
        title="Delete User"
        message="Are you sure you want to delete this user? This action cannot be undone."
        isDangerous={true}
      />

      <Footer />
    </>
  );
};

export default ManageUsersPage;
