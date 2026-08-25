import React, { useState, useRef, useEffect } from 'react';
import { GoSidebarExpand, GoSidebarCollapse } from "react-icons/go";
import Message from './Message';
import { chatAPI } from '../services/api';

const ChatArea = ({
  onToggleSidebar,
  selectedChat,
  onNewMessage,
  sidebarOpen,
  isMobile,
  onNewChat,
}) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!selectedChat) {
      setMessages([]);
      setInput('');
    } else {
      setMessages([
        { text: selectedChat.prompt, isUser: true },
        { text: selectedChat.response, isUser: false },
      ]);
    }
  }, [selectedChat]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { text: userMessage, isUser: true }]);
    setLoading(true);

    try {
      const { data } = await chatAPI.sendMessage(userMessage);
      setMessages((prev) => [...prev, { text: data.response, isUser: false }]);

      if (onNewMessage) {
        onNewMessage();
      }
    } catch (error) {
      console.error('Error:', error);
      let errorMsg = '❌ Sorry, an error occurred. ';
      if (error.response) {
        errorMsg += `Server error: ${error.response.data?.msg || error.response.status}`;
      } else if (error.request) {
        errorMsg = '🔌 Cannot connect to server. Make sure backend is running.';
      } else {
        errorMsg += error.message;
      }
      setMessages((prev) => [...prev, { text: errorMsg, isUser: false }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  const containerStyle = {
    height: '100dvh',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#1f2937',
    overflow: 'hidden',
    position: 'relative',
    maxHeight: '100dvh',
  };

  const navbarStyle = {
    flexShrink: 0,
    padding: '14px 16px',
    borderBottom: '2px solid #1a2234',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    backgroundColor: 'rgba(31, 41, 55, 0.98)',
    backdropFilter: 'blur(8px)',
    zIndex: 10,
    minHeight: '56px',
    width: '100%',
    position: 'relative',
    top: 0,
  };

  const messagesStyle = {
    flex: 1,
    overflowY: 'auto',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    WebkitOverflowScrolling: 'touch',
    overscrollBehavior: 'contain',
  };

  const inputStyle = {
    flexShrink: 0,
    height: '85px',
    boxSizing: 'border-box',
    padding: '12px 16px',
    borderTop: '2px solid #1a2234',
    backgroundColor: 'rgba(31, 41, 55, 0.98)',
    backdropFilter: 'blur(8px)',
    width: '100%',
    position: 'relative',
    bottom: 0,
  };

  return (
    <div style={containerStyle}>
      {/* Chat Area Navbar */}
      <div style={navbarStyle}>
        <button
          onClick={onToggleSidebar}
          style={{
            padding: '8px',
            background: 'transparent',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            color: 'white',
            fontSize: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: '36px',
            minHeight: '36px',
          }}
          title={sidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
        >
          {sidebarOpen ? <GoSidebarExpand /> : <GoSidebarCollapse />}
        </button>
        <h2
          style={{
            color: 'white',
            fontWeight: 500,
            fontSize: '16px',
            margin: 0,
            flex: 1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {selectedChat ? 'Chat' : 'New Conversation'}
        </h2>
      </div>

      {/* Messages */}
      <div style={messagesStyle}>
        {messages.length === 0 ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              color: '#9ca3af',
              padding: '0 16px',
            }}
          >
            <img src="/AyubChatAi.png" alt="AyubChatAi Logo" style={{ width: '70px', height: '70px', borderRadius: '50%', marginBottom: '16px' }} />
            <h3
              style={{
                fontSize: '24px',
                fontWeight: 600,
                color: 'white',
                marginBottom: '8px',
                textAlign: 'center',
              }}
            >
              How can I help you?
            </h3>
            <p
              style={{
                textAlign: 'center',
                maxWidth: '400px',
                fontSize: '14px',
              }}
            >
              Ask me anything! I'm here to assist you with your questions.
            </p>

            {/* Line Under How can I help you? */}
            <div
              style={{
                borderBottom: '1px solid #374151',
                width: '100%',
                maxWidth: '400px',
                marginTop: '16px',
                marginBottom: '16px',
              }}
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '8px',
                width: '100%',
                maxWidth: '400px',
              }}
            >
              {['What is React?', 'JavaScript', 'Learn Python', 'What is AI?'].map((text) => (
                <button
                  key={text}
                  onClick={() => {
                    setInput(text);
                    inputRef.current?.focus();
                  }}
                  style={{
                    padding: '10px 16px',
                    backgroundColor: '#374151',
                    border: 'none',
                    borderRadius: '8px',
                    color: 'white',
                    fontSize: '14px',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className="message-enter">
              <Message message={msg.text} isUser={msg.isUser} />
            </div>
          ))
        )}
        {loading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div
              style={{
                backgroundColor: '#374151',
                borderRadius: '8px',
                padding: '12px 16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    width: '16px',
                    height: '16px',
                    border: '2px solid #60a5fa',
                    borderTopColor: 'transparent',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                  }}
                />
                <span style={{ color: '#d1d5db', fontSize: '14px' }}>
                  AI is thinking...
                </span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* ===== INPUT SECTION ===== */}
      <div style={inputStyle}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            maxWidth: '896px',
            margin: '0 auto',
            position: 'relative',
          }}
        >

          <form
            onSubmit={handleSend}
            style={{
              display: 'flex',
              gap: '8px',
              flex: 1,
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message..."
              style={{
                flex: 1,
                padding: '10px 16px',
                backgroundColor: '#374151',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                fontSize: '14px',
                outline: 'none',
                minHeight: '44px',
                WebkitAppearance: 'none',
              }}
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              style={{
                padding: '10px 20px',
                backgroundColor: '#1a2234',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                opacity: loading || !input.trim() ? 0.5 : 1,
                minHeight: '44px',
              }}
            >
              {loading ? 'wait!' : 'Send'}
            </button>
          </form>
        </div>

        <p
          style={{
            fontSize: '10px',
            color: '#6b7280',
            textAlign: 'center',
            marginTop: '8px',
            marginBottom: 0,
          }}
        >
          AI may make mistakes. Verify important information.
        </p>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default ChatArea;
