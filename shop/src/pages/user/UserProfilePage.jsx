import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Sidebar from '../../components/layout/Sidebar';
import AddressForm from '../../components/user/AddressForm';
import AuthInput from '../../components/auth/AuthInput';

const UserProfilePage = () => {
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
  });

  const [editMode, setEditMode] = useState(false);
  const [tempData, setTempData] = useState(profileData);
  const [showAddressForm, setShowAddressForm] = useState(false);

  const handleSaveProfile = () => {
    setProfileData(tempData);
    setEditMode(false);
  };

  const handleAddressSave = (addressData) => {
    setShowAddressForm(false);
  };

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar role="user" />
        <div className="flex-1">
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">My Profile</h1>

            {/* Profile Section */}
            <div className="bg-white rounded-lg shadow-md p-8 mb-8 max-w-2xl">
              <h2 className="text-xl font-bold mb-6">Personal Information</h2>

              {editMode ? (
                <div className="space-y-4">
                  <AuthInput
                    label="Full Name"
                    value={tempData.name}
                    onChange={(e) => setTempData({ ...tempData, name: e.target.value })}
                  />
                  <AuthInput
                    label="Email"
                    type="email"
                    value={tempData.email}
                    onChange={(e) => setTempData({ ...tempData, email: e.target.value })}
                  />
                  <AuthInput
                    label="Phone"
                    type="tel"
                    value={tempData.phone}
                    onChange={(e) => setTempData({ ...tempData, phone: e.target.value })}
                  />
                  <div className="flex gap-4 pt-4">
                    <button
                      onClick={handleSaveProfile}
                      className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={() => {
                        setEditMode(false);
                        setTempData(profileData);
                      }}
                      className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-600 mb-1">FULL NAME</p>
                    <p className="text-gray-800">{profileData.name}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600 mb-1">EMAIL</p>
                    <p className="text-gray-800">{profileData.email}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600 mb-1">PHONE</p>
                    <p className="text-gray-800">{profileData.phone}</p>
                  </div>
                  <div className="pt-4">
                    <button
                      onClick={() => setEditMode(true)}
                      className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                    >
                      Edit Profile
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Address Section */}
            <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl">
              <h2 className="text-xl font-bold mb-6">Pickup Address</h2>
              {showAddressForm ? (
                <AddressForm onSubmit={handleAddressSave} />
              ) : (
                <div>
                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <p className="text-gray-800">123 Main Street</p>
                    <p className="text-gray-800">Springfield, IL 62701</p>
                    <p className="text-gray-800">USA</p>
                  </div>
                  <button
                    onClick={() => setShowAddressForm(true)}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                  >
                    Update Address
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default UserProfilePage;
