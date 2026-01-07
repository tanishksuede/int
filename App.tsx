import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { DataProvider, useData } from './context/DataStore';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';
import CreatePost from './pages/CreatePost';
import Profile from './pages/Profile';
import CompanyDetail from './pages/CompanyDetail';
import Topics from './pages/Topics';
import TopicFeed from './pages/TopicFeed';
import Login from './pages/Login';
import { analytics } from './services/analyticsService';

// Navigation Tracker component
const NavigationTracker: React.FC = () => {
  const location = useLocation();
  const { currentUser } = useData();

  useEffect(() => {
    analytics.track({
      userId: currentUser?.id || 'guest',
      type: 'page_view',
      metadata: {
        path: location.pathname,
        search: location.search
      }
    });
  }, [location.pathname, currentUser?.id]);

  return null;
};

// Layout wrapper to include Nav and Sidebar
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen bg-slate-50">
    <Navbar />
    <div className="max-w-5xl mx-auto px-4 pt-6 flex gap-6">
      <Sidebar />
      <main className="flex-1 min-w-0">
        {children}
      </main>
    </div>
    <BottomNav />
  </div>
);

const App: React.FC = () => {
  return (
    <DataProvider>
      <Router>
        <NavigationTracker />
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/" element={
            <Layout>
              <Home />
            </Layout>
          } />

          <Route path="/trending" element={
            <Layout>
              <Home isTrending={true} />
            </Layout>
          } />

          <Route path="/topics" element={
            <Layout>
              <Topics />
            </Layout>
          } />

          <Route path="/topic/:tag" element={
            <Layout>
              <TopicFeed />
            </Layout>
          } />

          <Route path="/post/:id" element={
            <Layout>
              <PostDetail />
            </Layout>
          } />
          
          <Route path="/company/:companyId" element={
            <Layout>
              <CompanyDetail />
            </Layout>
          } />
          
          <Route path="/create" element={
            <Layout>
              <CreatePost />
            </Layout>
          } />
          
          <Route path="/profile/:userId" element={
            <Layout>
              <Profile />
            </Layout>
          } />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </DataProvider>
  );
};

export default App;