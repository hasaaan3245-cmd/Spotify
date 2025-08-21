import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Home, 
  Search, 
  Library, 
  User, 
  Heart, 
  Download,
  Plus,
  Music,
  X 
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [showCreatePlaylist, setShowCreatePlaylist] = useState(false);

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Library, label: 'Your Library', path: '/library', requireAuth: true },
  ];

  const libraryItems = [
    { icon: Heart, label: 'Liked Songs', path: '/liked', requireAuth: true },
    { icon: Download, label: 'Downloaded', path: '/downloaded', requireAuth: true },
  ];

  const handleNavigation = (path: string, requireAuth?: boolean) => {
    if (requireAuth && !isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate(path);
    onClose(); // Close mobile sidebar
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-50 w-64 bg-spotify-black transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-spotify-gray border-opacity-20">
          <div className="flex items-center space-x-2">
            <Music className="h-8 w-8 text-spotify-green" />
            <span className="text-xl font-bold text-white">Spotify</span>
          </div>
          <button 
            onClick={onClose}
            className="lg:hidden text-spotify-lightgray hover:text-white transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {/* Main Navigation */}
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path, item.requireAuth)}
                className="w-full flex items-center px-3 py-2 text-sm font-medium text-spotify-lightgray hover:text-white hover:bg-spotify-gray hover:bg-opacity-20 rounded-md transition-all duration-200 group"
              >
                <item.icon className="h-5 w-5 mr-3 group-hover:text-spotify-green transition-colors" />
                {item.label}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-spotify-gray border-opacity-20 my-4" />

          {/* Library Section */}
          {isAuthenticated && (
            <div className="space-y-1">
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-xs font-semibold text-spotify-lightgray uppercase tracking-wider">
                  Your Library
                </span>
                <button
                  onClick={() => setShowCreatePlaylist(!showCreatePlaylist)}
                  className="text-spotify-lightgray hover:text-white transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              
              {libraryItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavigation(item.path, item.requireAuth)}
                  className="w-full flex items-center px-3 py-2 text-sm font-medium text-spotify-lightgray hover:text-white hover:bg-spotify-gray hover:bg-opacity-20 rounded-md transition-all duration-200 group"
                >
                  <item.icon className="h-5 w-5 mr-3 group-hover:text-spotify-green transition-colors" />
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {/* User Profile */}
          {isAuthenticated ? (
            <div className="absolute bottom-4 left-3 right-3">
              <button
                onClick={() => handleNavigation('/profile')}
                className="w-full flex items-center px-3 py-3 bg-spotify-gray bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-all duration-200"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-spotify-green flex items-center justify-center">
                    {user?.profilePicture ? (
                      <img 
                        src={user.profilePicture} 
                        alt={user.username}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <User className="h-4 w-4 text-white" />
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium text-white truncate">
                      {user?.username}
                    </p>
                    <p className="text-xs text-spotify-lightgray">
                      {user?.isPremium ? 'Premium' : 'Free'}
                    </p>
                  </div>
                </div>
              </button>
            </div>
          ) : (
            <div className="absolute bottom-4 left-3 right-3 space-y-2">
              <button
                onClick={() => handleNavigation('/login')}
                className="w-full py-2 px-4 bg-transparent border border-spotify-lightgray text-spotify-lightgray hover:border-white hover:text-white rounded-full transition-all duration-200"
              >
                Log in
              </button>
              <button
                onClick={() => handleNavigation('/register')}
                className="w-full py-2 px-4 bg-spotify-green text-black font-semibold hover:bg-green-400 rounded-full transition-all duration-200"
              >
                Sign up
              </button>
            </div>
          )}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;