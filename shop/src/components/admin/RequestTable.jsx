import React from 'react';
import { FiEdit2, FiEye } from 'react-icons/fi';
import RequestStatusBadge from '../ewaste/RequestStatusBadge';

const RequestTable = ({ requests, onEdit, onView }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Request ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">User</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Quantity</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr key={request.id} className="border-b hover:bg-gray-50 transition">
                <td className="px-6 py-3 text-sm text-gray-600">#{request.id}</td>
                <td className="px-6 py-3 text-sm text-gray-800">{request.userName}</td>
                <td className="px-6 py-3 text-sm text-gray-600">{request.quantity} kg</td>
                <td className="px-6 py-3 text-sm">
                  <RequestStatusBadge status={request.status} />
                </td>
                <td className="px-6 py-3 text-sm text-gray-600">{request.date}</td>
                <td className="px-6 py-3 text-sm">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onView(request.id)}
                      className="text-blue-600 hover:text-blue-800 transition"
                      title="View"
                    >
                      <FiEye />
                    </button>
                    <button
                      onClick={() => onEdit(request.id)}
                      className="text-blue-600 hover:text-blue-800 transition"
                      title="Edit"
                    >
                      <FiEdit2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RequestTable;
