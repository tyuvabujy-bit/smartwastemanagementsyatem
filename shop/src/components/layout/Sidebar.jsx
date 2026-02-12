import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronDown, FiChevronRight } from 'react-icons/fi';

const Sidebar = ({ role }) => {
  const [expandedMenu, setExpandedMenu] = useState(null);

  const adminMenuItems = [
    { label: 'Dashboard', icon: '📊', href: '/admin-dashboard' },
    { label: 'Users', icon: '👥', href: '/manage-users' },
    { label: 'E-Waste Requests', icon: '♻️', href: '/manage-ewaste-requests' },
    { label: 'Recyclers', icon: '🏭', href: '/manage-recyclers' },
    { label: 'Reports', icon: '📈', href: '/reports-analytics' },
  ];

  const recyclerMenuItems = [
    { label: 'Dashboard', icon: '📊', href: '/recycler-dashboard' },
    { label: 'Assigned Pickups', icon: '🚚', href: '/assigned-pickups' },
    { label: 'Completed', icon: '✅', href: '/completed-pickups' },
  ];

  const userMenuItems = [
    { label: 'Dashboard', icon: '📊', href: '/user-dashboard' },
    { label: 'Create Request', icon: '📝', href: '/create-ewaste-request' },
    { label: 'My Requests', icon: '📋', href: '/my-requests' },
    { label: 'Profile', icon: '👤', href: '/user-profile' },
  ];

  let menuItems = [];
  if (role === 'admin') menuItems = adminMenuItems;
  else if (role === 'recycler') menuItems = recyclerMenuItems;
  else if (role === 'user') menuItems = userMenuItems;

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen sticky top-0">
      <div className="p-6 border-b border-gray-800">
        <h2 className="text-2xl font-bold">Smart E-Waste</h2>
        <p className="text-sm text-gray-400">{role.toUpperCase()} PANEL</p>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.href}
                className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition"
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
