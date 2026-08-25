import React, { useState, useEffect } from 'react';
import { FiLogOut } from "react-icons/fi";
import { GoSidebarExpand } from "react-icons/go";
import { RxCross2 } from "react-icons/rx";
import { IoMdAdd } from "react-icons/io";
import { LuMessageCircleMore } from "react-icons/lu";
import { useAuth } from '../context/AuthContext';
import { historyAPI } from '../services/api';

const Sidebar = ({
  isOpen,
  onToggle,
  onNewChat,
  onSelectChat,
  selectedId,
  isMobile,
  refreshTrigger,
}) => {
  const { user, logout } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const { data } = await historyAPI.getHistory();
      setHistory(data);
    } catch (error) {
      console.error('Error fetching history:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteHistoryItem = async (id, e) => {
    e.stopPropagation();
    try {
      await historyAPI.deleteItem(id);
      setHistory(history.filter((item) => item._id !== id));
      if (selectedId === id) {
        onSelectChat(null);
      }
    } catch (error) {
      console.error('Error deleting history:', error);
    }
  };

  const clearAllHistory = async () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      try {
        await historyAPI.clearAll();
        setHistory([]);
        onSelectChat(null);
      } catch (error) {
        console.error('Error clearing history:', error);
      }
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchHistory();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      fetchHistory();
    }
  }, [refreshTrigger]);

  return (
    <>
      {isMobile && isOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 40,
          }}
          onClick={onToggle}
        />
      )}

      <div
        style={{
          position: isMobile ? 'fixed' : 'relative',
          top: 0,
          left: 0,
          height: '100dvh',
          maxHeight: '100dvh',
          width: '280px',
          backgroundColor: '#111827',
          color: 'white',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s ease-in-out',
          overflow: 'hidden',
          flexShrink: 0,
          borderRight: '2px solid #1a2234',
        }}
      >
        {/* Sidebar Header */}
        <div
          style={{
            flexShrink: 0,
            padding: '14px 16px',
            borderBottom: '2px solid #1a2234',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            backgroundColor: '#1f2937',
            minHeight: '56px',
          }}
        >
          <img
            src="/AyubChatAi.png"
            alt="AyubChatAi Logo"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              objectFit: 'cover',
            }}
          />
          <span style={{ fontSize: '18px', fontWeight: 'bold', color: 'white' }}>
            AyubChatAi
          </span>
          {isMobile && (
            <button
              onClick={onToggle}
              style={{
                marginLeft: 'auto',
                padding: '8px',
                background: 'transparent',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                color: 'white',
                fontSize: '20px',
              }}
            >
              <GoSidebarExpand />
            </button>
          )}
        </div>

        {/* New Chat Button */}
        <div
          style={{
            flexShrink: 0,
            padding: '12px 16px',
            borderBottom: '1px solid #374151',
          }}
        >
          <button
            onClick={onNewChat}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#1a2234',
              border: 'none',
              borderRadius: '8px',
              color: 'white',
              fontWeight: 500,
              fontSize: '14px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <IoMdAdd size={18} /> New Chat
          </button>
        </div>

        {/* History List */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '12px 16px',
            WebkitOverflowScrolling: 'touch',
            overscrollBehavior: 'contain',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '12px',
            }}
          >
            <h3
              style={{
                fontSize: '12px',
                fontWeight: 500,
                color: '#9ca3af',
                margin: 0,
              }}
            >
              Recent Chats
            </h3>
            {history.length > 0 && (
              <button
                onClick={clearAllHistory}
                style={{
                  fontSize: '10px',
                  color: '#f87171',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Clear All
              </button>
            )}
          </div>

          {/* Line Under Recent Chats */}
          <div
            style={{
              borderBottom: '1px solid #374151',
              marginBottom: '12px',
            }}
          />

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '32px 0' }}>
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  border: '2px solid #3b82f6',
                  borderTopColor: 'transparent',
                  borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite',
                }}
              />
            </div>
          ) : history.length === 0 ? (
            <div style={{ padding: '32px 0', color: '#6b7280', textAlign: 'center' }}>
              <LuMessageCircleMore size={32} style={{ display: 'block', margin: '0 auto 8px' }} />
              <p style={{ fontSize: '14px', margin: 0 }}>No chat history</p>
              <p style={{ fontSize: '12px', margin: '4px 0 0' }}>Start a new conversation</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {history.map((item) => (
                <div
                  key={item._id}
                  onClick={() => {
                    onSelectChat(item);
                    if (isMobile) {
                      onToggle();
                    }
                  }}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    backgroundColor: selectedId === item._id ? '#374151' : 'transparent',
                    transition: 'background-color 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '8px',
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p
                        style={{
                          fontSize: '13px',
                          margin: 0,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.prompt}
                      </p>
                      <p
                        style={{
                          fontSize: '10px',
                          color: '#9ca3af',
                          margin: '4px 0 0 0',
                        }}
                      >
                        {new Date(item.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteHistoryItem(item._id, e);
                    }}
                    style={{
                      padding: '6px 8px',
                      background: 'transparent',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      color: '#9ca3af',
                      fontSize: '18px',
                      flexShrink: 0,
                      marginLeft: '8px',
                      opacity: isMobile ? 1 : 0,
                      transition: 'opacity 0.2s, background-color 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      if (!isMobile) {
                        e.currentTarget.style.opacity = 1;
                        e.currentTarget.style.backgroundColor = '#374151';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isMobile) {
                        e.currentTarget.style.opacity = 0;
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }
                    }}
                    onTouchStart={(e) => {
                      e.currentTarget.style.backgroundColor = '#374151';
                    }}
                    onTouchEnd={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <RxCross2 />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User Info + Logout */}
        <div
          style={{
            flexShrink: 0,
            height: '85px',
            boxSizing: 'border-box',
            padding: '12px 16px',
            borderTop: '2px solid #1a2234',
            backgroundColor: '#1f2937',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <p
                style={{
                  fontSize: '13px',
                  fontWeight: 500,
                  margin: 0,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {user?.username}
              </p>
              <p
                style={{
                  fontSize: '11px',
                  color: '#9ca3af',
                  margin: '4px 0 0 0',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {user?.email}
              </p>
            </div>
            <button
              onClick={logout}
              style={{
                marginLeft: '8px',
                padding: '6px 12px',
                backgroundColor: '#dc2626',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                fontSize: '18px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                flexShrink: 0,
              }}
            >
              <FiLogOut />
              <span
                style={{
                  display: 'none',
                  '@media(min-width:640px)': { display: 'inline' },
                }}
              >
                Logout
              </span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
};

export default Sidebar; 
