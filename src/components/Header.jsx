import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logoutUser } = useAppContext();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  // Don't show header on auth pages
  if (location.pathname === '/signup' || location.pathname === '/profile-setup') {
    return null;
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex-shrink-0 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <h1 className="text-2xl font-bold text-teal-700">HelpHive</h1>
          </div>
          
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); navigate('/'); }}
                className="text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                Home
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); navigate('/features'); }}
                className="text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                Features
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); navigate('/pods'); }}
                className="text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                Pods
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); navigate('/impact'); }}
                className="text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                Impact
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); navigate('/about'); }}
                className="text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                About
              </a>
            </div>
          </nav>
          
          <div className="flex items-center">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700">Hi, {user.name || user.email}</span>
                <button
                  onClick={handleLogout}
                  className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-700 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate('/signup')}
                className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-700 transition"
              >
                Join Now
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;