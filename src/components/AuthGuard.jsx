import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Login from './Login';
import Register from './Register';
import { MdFlashOn, MdPsychology, MdLockOutline } from "react-icons/md";

const AuthGuard = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (loading) {
    return (
      <div style={styles.loaderContainer}>
        <div style={styles.spinner} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div style={styles.container}>
        {/* Left Panel - Desktop only */}
        {!isMobile && (
          <div style={styles.leftPanel}>
            <div style={styles.brandWrapper}>
              <img src="/AyubChatAi.png" alt="AyubChatAi Logo" style={styles.logo} />
              <h1 style={styles.brandTitle}>AyubChatAi</h1>
            </div>
            <h2 style={styles.tagline}>AI-Powered Conversations</h2>
            <p style={styles.description}>
              Experience the future of communication with our intelligent chatbot.
              Get instant answers, creative insights, and meaningful conversations.
            </p>
            <div style={styles.features}>
              <div style={styles.featureItem}>
                <MdFlashOn style={styles.featureIcon} />
                <span>Real-time responses</span>
              </div>
              <div style={styles.featureItem}>
                <MdPsychology style={styles.featureIcon} />
                <span>Powered by advanced AI</span>
              </div>
              <div style={styles.featureItem}>
                <MdLockOutline style={styles.featureIcon} />
                <span>Secure & private</span>
              </div>
            </div>
          </div>
        )}

        {/* Right Panel - No Box, Direct Background */}
        <div style={isMobile ? styles.rightPanelMobile : styles.rightPanel}>
          {isLogin ? (
            <Login onSwitch={() => setIsLogin(false)} isMobile={isMobile} />
          ) : (
            <Register onSwitch={() => setIsLogin(true)} isMobile={isMobile} />
          )}
        </div>
      </div>
    );
  }

  return children;
};

const styles = {
  container: {
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    alignItems: 'stretch',
    background: 'linear-gradient(135deg, #1b2b41, #1f2937, #142235)',
    margin: 0,
    padding: 0,
    boxSizing: 'border-box',
  },
  leftPanel: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: '60px 80px',
    // background: '#1f2937',
    background: 'linear-gradient(135deg, #142235, #1f2937, #202d42)',
    borderRight: '1px solid rgba(255,255,255,0.06)',
  },
  brandWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '24px',
  },
  logo: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    objectFit: 'cover',
  },
  brandTitle: {
    fontSize: '32px',
    fontWeight: 700,
    color: '#ffffff',
    margin: 0,
    letterSpacing: '-0.5px',
  },
  tagline: {
    fontSize: '28px',
    fontWeight: 600,
    color: '#818cf8',
    margin: '0 0 16px 0',
  },
  description: {
    fontSize: '16px',
    color: 'rgba(255,255,255,0.6)',
    maxWidth: '420px',
    lineHeight: 1.7,
    margin: '0 0 32px 0',
  },
  features: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '15px',
    color: 'rgba(255,255,255,0.75)',
  },
  featureIcon: {
    fontSize: '20px',
    color: '#818cf8',
    width: '32px',
    textAlign: 'center',
  },
  rightPanel: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px',
  },
  rightPanelMobile: {
    flex: 1,
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px 16px 40px 16px',
    minHeight: '100vh',
  },
  loaderContainer: {
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0f0c29',
  },
  spinner: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    border: '4px solid rgba(99, 102, 241, 0.15)',
    borderTopColor: '#6366f1',
    animation: 'spin 0.8s linear infinite',
  },
};

// Responsive Styles
const responsiveStyles = document.createElement('style');
responsiveStyles.textContent = `
  @media (max-width: 1024px) {
    .auth-left {
      padding: 40px 48px !important;
    }
    .auth-tagline {
      font-size: 24px !important;
    }
  }

  @media (max-width: 768px) {
    .auth-container {
      flex-direction: column !important;
      padding: 0 !important;
      align-items: center !important;
      justify-content: flex-start !important;
      min-height: 100dvh !important;
    }
    .auth-left {
      display: none !important;
    }
    .auth-right {
      padding: 20px 16px 40px 16px !important;
      width: 100% !important;
      max-width: 100% !important;
      align-items: center !important;
      justify-content: center !important;
      background: transparent !important;
      min-height: 100vh !important;
    }
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(responsiveStyles);

export default AuthGuard;