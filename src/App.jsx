import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useProgress } from './hooks/useProgress';
import Sidebar from './components/layout/Sidebar';
import MobileNav from './components/layout/MobileNav';
import Home from './pages/Home';
import Learn from './pages/Learn';
import TopicDetail from './pages/TopicDetail';
import Practice from './pages/Practice';
import Interviews from './pages/Interviews';
import Glossary from './pages/Glossary';
import Resources from './pages/Resources';
import MentalMath from './pages/MentalMath';
import FirmTracks from './pages/FirmTracks';
import Sandbox from './pages/Sandbox';
import Recruiting from './pages/Recruiting';

export default function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const {
    progress,
    visitTopic,
    toggleProblem,
    toggleBookmark,
  } = useProgress();

  return (
    <BrowserRouter>
      <div className="app-layout">
        {/* Desktop sidebar */}
        <div className="sidebar-desktop" style={{ display: 'block' }}>
          <Sidebar
            collapsed={sidebarCollapsed}
            onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
        </div>

        {/* Mobile sidebar overlay */}
        {mobileSidebarOpen && (
          <>
            <div
              onClick={() => setMobileSidebarOpen(false)}
              style={{
                position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
                zIndex: 39, display: 'none',
              }}
              className="mobile-overlay"
            />
            <div style={{ position: 'fixed', zIndex: 40, top: 0, left: 0 }}>
              <Sidebar collapsed={false} onToggle={() => setMobileSidebarOpen(false)} />
            </div>
          </>
        )}

        {/* Main content */}
        <main
          className="main-content"
          style={{
            marginLeft: sidebarCollapsed ? '64px' : '260px',
            transition: 'margin-left 0.3s ease',
          }}
        >
          <Routes>
            <Route path="/" element={<Home progress={progress} />} />
            <Route path="/learn" element={<Learn progress={progress} />} />
            <Route path="/learn/:topicId" element={<TopicDetail onVisitTopic={visitTopic} />} />
            <Route path="/practice" element={
              <Practice
                progress={progress}
                onToggleProblem={toggleProblem}
                onToggleBookmark={toggleBookmark}
              />
            } />
            <Route path="/interviews" element={<Interviews />} />
            <Route path="/mental-math" element={<MentalMath />} />
            <Route path="/tracks" element={<FirmTracks />} />
            <Route path="/sandbox" element={<Sandbox />} />
            <Route path="/recruiting" element={<Recruiting />} />
            <Route path="/glossary" element={<Glossary />} />
            <Route path="/resources" element={<Resources />} />
          </Routes>
        </main>

        {/* Mobile bottom nav */}
        <MobileNav onOpenSidebar={() => setMobileSidebarOpen(true)} />
      </div>
    </BrowserRouter>
  );
}
