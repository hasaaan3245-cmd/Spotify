import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { PlayerProvider } from './contexts/PlayerContext';
import Layout from './components/layout/Layout';
import Home from './components/pages/Home';
import Search from './components/pages/Search';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import LoadingSpinner from './components/ui/LoadingSpinner';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-spotify-dark flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading..." />
      </div>
    );
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

// Public Route Component (redirect if authenticated)
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-spotify-dark flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading..." />
      </div>
    );
  }

  return !isAuthenticated ? <>{children}</> : <Navigate to="/" />;
};

// App Routes Component
const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route 
        path="/login" 
        element={
          <PublicRoute>
            <LoginForm />
          </PublicRoute>
        } 
      />
      <Route 
        path="/register" 
        element={
          <PublicRoute>
            <RegisterForm />
          </PublicRoute>
        } 
      />

      {/* Protected routes */}
      <Route 
        path="/" 
        element={
          <Layout>
            <Home />
          </Layout>
        } 
      />
      <Route 
        path="/search" 
        element={
          <Layout>
            <Search />
          </Layout>
        } 
      />
      <Route 
        path="/library" 
        element={
          <ProtectedRoute>
            <Layout>
              <div className="p-6">
                <h1 className="text-2xl font-bold text-white mb-6">Your Library</h1>
                <p className="text-spotify-lightgray">Your playlists and liked songs will appear here.</p>
              </div>
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/liked" 
        element={
          <ProtectedRoute>
            <Layout>
              <div className="p-6">
                <h1 className="text-2xl font-bold text-white mb-6">Liked Songs</h1>
                <p className="text-spotify-lightgray">Songs you've liked will appear here.</p>
              </div>
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/downloaded" 
        element={
          <ProtectedRoute>
            <Layout>
              <div className="p-6">
                <h1 className="text-2xl font-bold text-white mb-6">Downloaded Songs</h1>
                <p className="text-spotify-lightgray">Your downloaded songs for offline listening.</p>
              </div>
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
            <Layout>
              <div className="p-6">
                <h1 className="text-2xl font-bold text-white mb-6">Profile</h1>
                <p className="text-spotify-lightgray">Manage your profile settings.</p>
              </div>
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/genre/:genre" 
        element={
          <Layout>
            <div className="p-6">
              <h1 className="text-2xl font-bold text-white mb-6">Genre Music</h1>
              <p className="text-spotify-lightgray">Explore music by genre.</p>
            </div>
          </Layout>
        } 
      />

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

// Main App Component
const App: React.FC = () => {
  return (
    <AuthProvider>
      <PlayerProvider>
        <Router>
          <div className="App">
            <AppRoutes />
          </div>
        </Router>
      </PlayerProvider>
    </AuthProvider>
  );
};

export default App;