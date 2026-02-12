import React, { useEffect, useState } from 'react';
import { FiX } from 'react-icons/fi';

const NotificationToast = ({ message, type = 'info', duration = 4000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const typeClasses = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500',
  };

  return (
    <div className={`fixed bottom-4 right-4 p-4 rounded-lg text-white flex items-center gap-3 shadow-lg ${typeClasses[type]} z-50`}>
      <span>{message}</span>
      <button onClick={onClose} className="hover:opacity-75 transition">
        <FiX size={18} />
      </button>
    </div>
  );
};

export default NotificationToast;
