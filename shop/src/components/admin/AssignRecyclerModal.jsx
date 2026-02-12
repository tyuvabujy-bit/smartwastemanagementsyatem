import React, { useState } from 'react';
import Modal from '../common/Modal';

const AssignRecyclerModal = ({ isOpen, onClose, onSubmit, recyclers, loading = false }) => {
  const [selectedRecycler, setSelectedRecycler] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    if (selectedRecycler) {
      onSubmit({ recyclerId: selectedRecycler, notes });
      setSelectedRecycler('');
      setNotes('');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Assign Recycler">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Recycler <span className="text-red-500">*</span>
          </label>
          <select
            value={selectedRecycler}
            onChange={(e) => setSelectedRecycler(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Choose a recycler</option>
            {recyclers.map((recycler) => (
              <option key={recycler.id} value={recycler.id}>
                {recycler.name} ({recycler.completedRequests} completed)
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notes (Optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add any special instructions..."
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>
        <div className="flex gap-2 justify-end pt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!selectedRecycler || loading}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
          >
            {loading ? 'Assigning...' : 'Assign'}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default AssignRecyclerModal;
