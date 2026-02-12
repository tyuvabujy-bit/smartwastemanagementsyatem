import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Sidebar from '../../components/layout/Sidebar';
import EwasteRequestForm from '../../components/ewaste/EwasteRequestForm';
import NotificationToast from '../../components/user/NotificationToast';

const CreateEwasteRequestPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      // Mock API call
      setTimeout(() => {
        setNotification({ message: 'Request created successfully!', type: 'success' });
        setTimeout(() => navigate('/my-requests'), 2000);
      }, 1500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar role="user" />
        <div className="flex-1">
          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Create E-Waste Request</h1>
              <p className="text-gray-600">Submit a new e-waste pickup request</p>
            </div>

            <div className="max-w-2xl bg-white rounded-lg shadow-md p-8">
              <EwasteRequestForm onSubmit={handleSubmit} loading={loading} />
            </div>
          </div>
        </div>
      </div>
      {notification && (
        <NotificationToast
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      <Footer />
    </>
  );
};

export default CreateEwasteRequestPage;
