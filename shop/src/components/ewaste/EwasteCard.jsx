import React from 'react';
import { FiTrash2 } from 'react-icons/fi';
import RequestStatusBadge from './RequestStatusBadge';

const EwasteCard = ({ request, onDelete, onView }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-800">Request #{request.id}</h3>
            <p className="text-sm text-gray-600">{request.date}</p>
          </div>
          <RequestStatusBadge status={request.status} />
        </div>

        <div className="space-y-2 mb-4 text-gray-700 text-sm">
          <p>
            <span className="font-semibold">Categories:</span> {request.categories.join(', ')}
          </p>
          <p>
            <span className="font-semibold">Quantity:</span> {request.quantity} kg
          </p>
          <p>
            <span className="font-semibold">Location:</span> {request.location}
          </p>
          <p>
            <span className="font-semibold">Pickup Date:</span> {request.pickupDate}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onView(request.id)}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded transition"
          >
            View Details
          </button>
          <button
            onClick={() => onDelete(request.id)}
            className="bg-red-500 hover:bg-red-600 text-white p-2 rounded transition"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EwasteCard;
