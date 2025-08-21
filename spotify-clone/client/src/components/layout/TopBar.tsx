import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Menu, 
  ChevronLeft, 
  ChevronRight, 
  User,
  Settings,
  LogOut,
  Crown
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface TopBarProps {
  onMenuClick: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/');
  };

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Home';
      case '/search':
        return 'Search';
      case '/library':
        return 'Your Library';
      case '/liked':
        return 'Liked Songs';
      case '/downloaded':
        return 'Downloaded';
      case '/profile':
        return 'Profile';
      default:
        return 'Spotify';
    }
  };

  return (
    <header className="bg-spotify-dark bg-opacity-90 backdrop-blur-md border-b border-spotify-gray border-opacity-20 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
      {/* Left section */}
      <div className="flex items-center space-x-4">
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden text-spotify-lightgray hover:text-white transition-colors p-2 -ml-2"
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Navigation buttons */}
        <div className="hidden md:flex items-center space-x-2">
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 bg-spotify-black bg-opacity-50 hover:bg-opacity-70 rounded-full flex items-center justify-center text-spotify-lightgray hover:text-white transition-all duration-200"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => navigate(1)}
            className="w-8 h-8 bg-spotify-black bg-opacity-50 hover:bg-opacity-70 rounded-full flex items-center justify-center text-spotify-lightgray hover:text-white transition-all duration-200"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Page title */}
        <h1 className="text-xl font-bold text-white md:ml-4">
          {getPageTitle()}
        </h1>
      </div>

      {/* Right section */}
      <div className="flex items-center space-x-4">
        {isAuthenticated ? (
          <div className="relative" ref={dropdownRef}>
            {/* Profile button */}
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center space-x-2 bg-spotify-black bg-opacity-50 hover:bg-opacity-70 rounded-full px-3 py-2 transition-all duration-200"
            >
              <div className="w-6 h-6 rounded-full bg-spotify-green flex items-center justify-center">
                {user?.profilePicture ? (
                  <img 
                    src={user.profilePicture} 
                    alt={user.username}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                ) : (
                  <User className="h-3 w-3 text-white" />
                )}
              </div>
              <span className="hidden sm:block text-sm font-medium text-white">
                {user?.username}
              </span>
              {user?.isPremium && (
                <Crown className="h-4 w-4 text-yellow-400" />
              )}
            </button>

            {/* Dropdown menu */}
            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-spotify-dark border border-spotify-gray border-opacity-20 rounded-lg shadow-xl py-2 animate-fade-in">
                <button
                  onClick={() => {
                    navigate('/profile');
                    setShowDropdown(false);
                  }}
                  className="w-full flex items-center px-4 py-2 text-sm text-spotify-lightgray hover:text-white hover:bg-spotify-gray hover:bg-opacity-20 transition-all duration-200"
                >
                  <User className="h-4 w-4 mr-3" />
                  Profile
                </button>
                
                <button
                  onClick={() => {
                    navigate('/settings');
                    setShowDropdown(false);
                  }}
                  className="w-full flex items-center px-4 py-2 text-sm text-spotify-lightgray hover:text-white hover:bg-spotify-gray hover:bg-opacity-20 transition-all duration-200"
                >
                  <Settings className="h-4 w-4 mr-3" />
                  Settings
                </button>

                <div className="border-t border-spotify-gray border-opacity-20 my-2" />

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center px-4 py-2 text-sm text-spotify-lightgray hover:text-white hover:bg-spotify-gray hover:bg-opacity-20 transition-all duration-200"
                >
                  <LogOut className="h-4 w-4 mr-3" />
                  Log out
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate('/login')}
              className="text-spotify-lightgray hover:text-white font-medium transition-colors"
            >
              Log in
            </button>
            <button
              onClick={() => navigate('/register')}
              className="bg-spotify-green text-black font-semibold px-6 py-2 rounded-full hover:bg-green-400 transition-all duration-200"
            >
              Sign up
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default TopBar;