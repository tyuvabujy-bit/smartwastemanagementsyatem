import React, { useState } from 'react';
import CategorySelector from './CategorySelector';
import QuantityInput from './QuantityInput';
import Loader from '../common/Loader';

const EwasteRequestForm = ({ onSubmit, loading = false, initialData = null }) => {
  const [formData, setFormData] = useState(
    initialData || {
      categories: [],
      quantity: '',
      description: '',
      location: '',
      preferredPickupDate: '',
    }
  );
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (formData.categories.length === 0) newErrors.categories = 'Select at least one category';
    if (!formData.quantity) newErrors.quantity = 'Quantity is required';
    else if (parseFloat(formData.quantity) <= 0) newErrors.quantity = 'Quantity must be greater than 0';
    if (!formData.location) newErrors.location = 'Location is required';
    if (!formData.preferredPickupDate) newErrors.preferredPickupDate = 'Preferred pickup date is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {loading && <Loader fullPage />}
      <CategorySelector
        selectedCategories={formData.categories}
        onChange={(categories) => setFormData({ ...formData, categories })}
      />
      <QuantityInput
        label="Total Quantity"
        value={formData.quantity}
        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
        unit="kg"
        error={errors.quantity}
      />
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Describe the e-waste items..."
          rows="4"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Pickup Location <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          placeholder="Street address, city, state, zip"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors.location
              ? 'border-red-500 focus:ring-red-500'
              : 'border-gray-300 focus:ring-blue-500'
          }`}
        />
        {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location}</p>}
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Preferred Pickup Date <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          value={formData.preferredPickupDate}
          onChange={(e) => setFormData({ ...formData, preferredPickupDate: e.target.value })}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            errors.preferredPickupDate
              ? 'border-red-500 focus:ring-red-500'
              : 'border-gray-300 focus:ring-blue-500'
          }`}
        />
        {errors.preferredPickupDate && (
          <p className="text-red-500 text-sm mt-1">{errors.preferredPickupDate}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition disabled:opacity-50"
      >
        {loading ? 'Submitting...' : 'Submit Request'}
      </button>
    </form>
  );
};

export default EwasteRequestForm;
