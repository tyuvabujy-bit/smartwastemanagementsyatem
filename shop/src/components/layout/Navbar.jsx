import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiLogOut } from 'react-icons/fi';
import { getCurrentUser, removeToken, removeCurrentUser } from '../../utils/auth';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    removeToken();
    removeCurrentUser();
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-white rounded-full p-2">
              <span className="text-2xl">♻️</span>
            </div>
            <span className="font-bold text-xl hidden sm:inline">Smart E-Waste</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-blue-200 transition">
              Home
            </Link>
            <Link to="/about" className="hover:text-blue-200 transition">
              About
            </Link>
            <Link to="/contact" className="hover:text-blue-200 transition">
              Contact
            </Link>

            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm">Welcome, {user.name}</span>
                {user.role === 'user' && (
                  <Link to="/user-dashboard" className="hover:text-blue-200 transition">
                    Dashboard
                  </Link>
                )}
                {user.role === 'recycler' && (
                  <Link to="/recycler-dashboard" className="hover:text-blue-200 transition">
                    Dashboard
                  </Link>
                )}
                {user.role === 'admin' && (
                  <Link to="/admin-dashboard" className="hover:text-blue-200 transition">
                    Admin
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link
                  to="/login"
                  className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-50 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="border border-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-blue-500 pt-4">
            <div className="flex flex-col space-y-2">
              <Link to="/" className="hover:text-blue-200 transition py-2">
                Home
              </Link>
              <Link to="/about" className="hover:text-blue-200 transition py-2">
                About
              </Link>
              <Link to="/contact" className="hover:text-blue-200 transition py-2">
                Contact
              </Link>

              {user ? (
                <>
                  <span className="text-sm py-2">Welcome, {user.name}</span>
                  {user.role === 'user' && (
                    <Link to="/user-dashboard" className="hover:text-blue-200 transition py-2">
                      Dashboard
                    </Link>
                  )}
                  {user.role === 'recycler' && (
                    <Link to="/recycler-dashboard" className="hover:text-blue-200 transition py-2">
                      Dashboard
                    </Link>
                  )}
                  {user.role === 'admin' && (
                    <Link to="/admin-dashboard" className="hover:text-blue-200 transition py-2">
                      Admin
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex flex-col space-y-2">
                  <Link
                    to="/login"
                    className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-50 transition text-center"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="border border-white px-4 py-2 rounded hover:bg-blue-700 transition text-center"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
