import React from 'react';
import { STATUS_COLORS, REQUEST_STATUS } from '../../utils/constants';

const RequestStatusBadge = ({ status }) => {
  const statusLabels = {
    pending: 'Pending',
    assigned: 'Assigned',
    picked_up: 'Picked Up',
    completed: 'Completed',
    cancelled: 'Cancelled',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[status] || STATUS_COLORS.pending}`}>
      {statusLabels[status] || status}
    </span>
  );
};

export default RequestStatusBadge;
