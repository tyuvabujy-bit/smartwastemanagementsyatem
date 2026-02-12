import React from 'react';

const FilterDropdown = ({ label, options, value, onChange, multiple = false }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <select
        value={value}
        onChange={onChange}
        multiple={multiple}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All</option>
        {options.map((option) => (
          <option key={option.id || option.value} value={option.id || option.value}>
            {option.label || option.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterDropdown;
