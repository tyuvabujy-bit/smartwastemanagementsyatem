import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-green-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Logo / Title */}
        <div className="flex items-center space-x-2">
          <span className="text-2xl">♻️</span>
          <h1 className="text-xl font-bold tracking-wide">
            Smart Waste Management
          </h1>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#dashboard" className="hover:text-green-200">
            Dashboard
          </a>
          <a href="#analytics" className="hover:text-green-200">
            Analytics
          </a>
          <a href="#bins" className="hover:text-green-200">
            Smart Bins
          </a>
          <a href="#reports" className="hover:text-green-200">
            Reports
          </a>
          <button className="bg-white text-green-600 px-4 py-2 rounded-md font-semibold hover:bg-green-100">
            Login
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-green-700 px-4 pb-4 space-y-3">
          <a href="#dashboard" className="block hover:text-green-200">
            Dashboard
          </a>
          <a href="#analytics" className="block hover:text-green-200">
            Analytics
          </a>
          <a href="#bins" className="block hover:text-green-200">
            Smart Bins
          </a>
          <a href="#reports" className="block hover:text-green-200">
            Reports
          </a>
          <button className="w-full bg-white text-green-600 px-4 py-2 rounded-md font-semibold hover:bg-green-100">
            Login
          </button>
        </div>
      )}
    </header>
  );
}
