'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Icon from './Icon';

export default function LoginCard() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const router = useRouter();
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Dummy credentials
  const VALID_USERNAME = 'admin';
  const VALID_PASSWORD = 'admin123';

  const showToastMessage = (message: string): void => {
    setToastMessage(message);
    setShowToast(true);

    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }

    toastTimeoutRef.current = setTimeout(() => {
      setShowToast(false);
      setTimeout(() => setToastMessage(''), 300);
    }, 3000);
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    if (!username || !password) {
      showToastMessage('Please fill in all fields');
      return;
    }

    setIsLoading(true);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1800));

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      // Store auth state (in real app, use proper auth tokens)
      if (typeof window !== 'undefined') {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('user', JSON.stringify({ username, role: 'admin' }));
      }

      showToastMessage('Authentication successful! Redirecting...');

      // Redirect to dashboard after short delay
      setTimeout(() => {
        router.push('/dashboard');
      }, 1000);
    } else {
      setIsLoading(false);
      showToastMessage('Invalid username or password');
    }
  };

  const togglePassword = (): void => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      <div className="login-card">
        {/* Status bar */}
        <div className="status-bar">
          <div className="status-dot" />
          <span className="status-text">SECURE CONNECTION ESTABLISHED</span>
        </div>

        {/* Login form */}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <div className="input-wrap">
              <input
                type="text"
                id="username"
                className="form-input"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
              <span className="icon-left">
                <Icon icon="mdi:account-outline" width={16} height={16} />
              </span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrap">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                className="form-input"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
              <span className="icon-left">
                <Icon icon="mdi:lock-outline" width={16} height={16} />
              </span>
              <button
                type="button"
                className="pw-toggle"
                onClick={togglePassword}
                aria-label="Toggle password"
              >
                <Icon 
                  icon={showPassword ? "mdi:eye-outline" : "mdi:eye-off-outline"} 
                  width={16} 
                  height={16} 
                />
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={isLoading}
            style={{
              opacity: isLoading ? 0.6 : 1,
              pointerEvents: isLoading ? 'none' as const : 'auto',
            }}
          >
            {isLoading ? 'AUTHENTICATING...' : 'Log in'}
          </button>
        </form>

        {/* Bottom links */}
        <div className="bottom-links">
          <a href="#">Forgot password?</a>
          <span className="sep">|</span>
          <a href="#">Need help?</a>
        </div>
      </div>

      {/* Toast notification */}
      {showToast && toastMessage && (
        <div className={`toast ${showToast ? 'show' : ''}`}>{toastMessage}</div>
      )}
    </>
  );
}