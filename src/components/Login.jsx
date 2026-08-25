import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { MdEmail, MdLock, MdLogin } from "react-icons/md";
import { FaUser } from "react-icons/fa";

const Login = ({ onSwitch, isMobile }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.response?.data?.msg || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      {isMobile && (
        <>
          <div style={styles.logoWrapper}>
            <img src="/AyubChatAi.png" alt="AyubChatAi Logo" style={styles.logo} />
            <h1 style={styles.brandName}>AyubChatAi</h1>
          </div>
          <h2 style={styles.tagline}>AI-Powered Conversations</h2>
          <p style={styles.desc}>
            Experience the future of communication with our intelligent chatbot.
          </p>
        </>
      )}

      {!isMobile && (
        <div style={styles.header}>
          <h2 style={styles.title}>Welcome Back</h2>
          <p style={styles.subtitle}>Login to continue</p>
        </div>
      )}

      {error && <div style={styles.error}>{error}</div>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputWrapper}>
          <MdEmail style={styles.inputIcon} />
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />
        </div>
        <div style={styles.inputWrapper}>
          <MdLock style={styles.inputIcon} />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
        </div>
        <button type="submit" disabled={loading} style={styles.button}>
          <MdLogin style={styles.buttonIcon} />
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p style={styles.footer}>
        Don't have an account?{' '}
        <button onClick={onSwitch} style={styles.link}>
          Register
        </button>
      </p>
    </div>
  );
};

const styles = {
  wrapper: {
    width: '100%',
    maxWidth: '400px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px 0',
    boxSizing: 'border-box',
  },
  logoWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
  },
  logo: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    objectFit: 'cover',
  },
  brandName: {
    fontSize: '28px',
    fontWeight: 700,
    color: '#ffffff',
    margin: 0,
  },
  tagline: {
    fontSize: '20px',
    fontWeight: 600,
    color: '#818cf8',
    margin: '0 0 8px 0',
    textAlign: 'center',
  },
  desc: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.5)',
    textAlign: 'center',
    margin: '0 0 24px 0',
    maxWidth: '320px',
  },
  header: {
    marginBottom: '28px',
    textAlign: 'center',
    width: '100%',
  },
  title: {
    fontSize: '26px',
    fontWeight: 600,
    color: '#ffffff',
    margin: '0 0 4px 0',
  },
  subtitle: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.5)',
    margin: 0,
  },
  error: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    color: '#f87171',
    fontSize: '14px',
    marginBottom: '20px',
    textAlign: 'center',
    boxSizing: 'border-box',
  },
  form: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  inputWrapper: {
    position: 'relative',
    width: '100%',
  },
  inputIcon: {
    position: 'absolute',
    left: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'rgba(255,255,255,0.3)',
    fontSize: '20px',
  },
  input: {
    width: '100%',
    padding: '14px 18px 14px 48px',
    fontSize: '15px',
    borderRadius: '12px',
    border: '1px solid rgba(255,255,255,0.1)',
    backgroundColor: 'rgba(255,255,255,0.06)',
    color: '#ffffff',
    outline: 'none',
    transition: 'border-color 0.3s, box-shadow 0.3s',
    boxSizing: 'border-box',
  },
  button: {
    width: '100%',
    padding: '14px',
    fontSize: '16px',
    fontWeight: 600,
    borderRadius: '12px',
    border: 'none',
    backgroundColor: '#6366f1',
    color: '#ffffff',
    cursor: 'pointer',
    transition: 'background-color 0.3s, transform 0.15s',
    marginTop: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },
  buttonIcon: {
    fontSize: '20px',
  },
  footer: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.5)',
    marginTop: '20px',
    textAlign: 'center',
  },
  link: {
    background: 'none',
    border: 'none',
    color: '#818cf8',
    fontSize: '14px',
    fontWeight: 500,
    cursor: 'pointer',
    padding: 0,
    transition: 'color 0.3s',
  },
};

// Global hover styles
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  input:focus {
    border-color: #818cf8 !important;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2) !important;
  }
  button[type="submit"]:hover:not(:disabled) {
    background-color: #4f46e5 !important;
    transform: scale(1.01);
  }
  button[type="submit"]:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .link-btn:hover {
    color: #a5b4fc !important;
  }
`;
document.head.appendChild(styleSheet);

export default Login;