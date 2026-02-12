import React from 'react';

const QuantityInput = ({ label, value, onChange, unit = 'kg', error }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="flex gap-2">
        <input
          type="number"
          min="0.1"
          step="0.1"
          value={value}
          onChange={onChange}
          placeholder="0"
          className={`flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            error
              ? 'border-red-500 focus:ring-red-500'
              : 'border-gray-300 focus:ring-blue-500'
          }`}
        />
        <span className="px-4 py-2 bg-gray-100 rounded-lg text-gray-700 font-medium">
          {unit}
        </span>
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default QuantityInput;
