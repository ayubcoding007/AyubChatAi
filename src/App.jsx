import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthGuard from './components/AuthGuard';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';

const AppContent = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedChat, setSelectedChat] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [refreshHistory, setRefreshHistory] = useState(false);
  const [newChatTrigger, setNewChatTrigger] = useState(0);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleNewChat = () => {
    setSelectedChat(null);
    setNewChatTrigger((prev) => prev + 1);
    setRefreshHistory((prev) => !prev);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const handleSelectChat = (chat) => {
    setSelectedChat(chat);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const handleNewMessage = () => {
    setRefreshHistory((prev) => !prev);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div
      style={{
        display: 'flex',
        height: '100dvh',
        maxHeight: '100dvh',
        width: '100%',
        backgroundColor: '#111827',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          position: isMobile ? 'fixed' : 'relative',
          top: 0,
          left: 0,
          height: '100%',
          zIndex: isMobile && sidebarOpen ? 50 : 0,
          flexShrink: 0,
          width: sidebarOpen ? '280px' : '0px',
          overflow: 'hidden',
          transition: 'width 0.3s ease-in-out',
          display: isMobile ? (sidebarOpen ? 'block' : 'none') : 'block',
        }}
      >
        <Sidebar
          isOpen={sidebarOpen}
          onToggle={toggleSidebar}
          onNewChat={handleNewChat}
          onSelectChat={handleSelectChat}
          selectedId={selectedChat?._id}
          isMobile={isMobile}
          refreshTrigger={refreshHistory}
        />
      </div>

      {/* Chat Area */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          height: '100dvh',
          maxHeight: '100dvh',
          overflow: 'hidden',
          position: 'relative',
          width: isMobile ? '100%' : 'auto',
        }}
      >
        <ChatArea
          key={newChatTrigger}
          onToggleSidebar={toggleSidebar}
          selectedChat={selectedChat}
          onNewMessage={handleNewMessage}
          sidebarOpen={sidebarOpen}
          isMobile={isMobile}
          onNewChat={handleNewChat}
        />
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AuthGuard>
        <AppContent />
      </AuthGuard>
    </AuthProvider>
  );
}

export default App;