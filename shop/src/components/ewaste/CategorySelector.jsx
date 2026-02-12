import React from 'react';
import { EWASTE_CATEGORIES } from '../../utils/constants';

const CategorySelector = ({ selectedCategories, onChange, multiple = true }) => {
  const handleToggle = (categoryId) => {
    if (multiple) {
      const updated = selectedCategories.includes(categoryId)
        ? selectedCategories.filter((id) => id !== categoryId)
        : [...selectedCategories, categoryId];
      onChange(updated);
    } else {
      onChange(selectedCategories[0] === categoryId ? [] : [categoryId]);
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        E-Waste Categories {multiple && <span className="text-gray-500">(Select multiple)</span>}
      </label>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {EWASTE_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => handleToggle(category.id)}
            className={`p-3 rounded-lg border-2 transition text-center ${
              selectedCategories.includes(category.id)
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <div className="text-2xl mb-1">{category.icon}</div>
            <div className="text-sm font-medium">{category.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySelector;
