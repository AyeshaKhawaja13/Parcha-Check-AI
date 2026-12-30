import React, { useState } from 'react';
import { Lock, Mail, User } from 'lucide-react';
import ParchaLogo from './ParchaLogo';

const ACCOUNTS_KEY = 'parcha_check_accounts';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function hashPassword(password) {
  if (window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(password);
    const digest = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return btoa(String.fromCharCode(...new TextEncoder().encode(password)));
}

function loadAccounts() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function LoginScreen({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    if (mode === 'signup' && cleanName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!EMAIL_REGEX.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const accounts = loadAccounts();
    const pwdHash = await hashPassword(password);

    if (mode === 'signup') {
      if (accounts[cleanEmail]) {
        setError('An account with this email already exists. Please log in.');
        return;
      }
      accounts[cleanEmail] = { name: cleanName, email: cleanEmail, pwdHash };
      try {
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      } catch {
        // Ignore storage errors
      }
      setError('');
      onLogin({ name: cleanName, email: cleanEmail });
      return;
    }

    const existing = accounts[cleanEmail];
    if (!existing || existing.pwdHash !== pwdHash) {
      setError(
        existing
          ? 'Incorrect password for this account.'
          : 'No account found for this email. Please create an account first.'
      );
      return;
    }

    setError('');
    onLogin({
      name: existing.name,
      email: cleanEmail,
    });
  };

  return (
    <div className="split-auth-page">
      {/* Left Side: Clean Editorial Auth Form */}
      <div className="split-auth-left">
        <div className="split-auth-box">
          <div className="auth-logo-center">
            <ParchaLogo size={30} showWordmark />
          </div>

          <div className="auth-about">
            <h2>ParchaCheck AI helps teachers check handwritten student exam papers</h2>
            <ul>
              <li>Upload your paper and the student’s solution. You get a marked PDF showing where marks were lost, plus an answer key as a guide.</li>
              <li>Students see each mistake and its correction in English and Roman Urdu, so they know what to revise before the next exam.</li>
            </ul>
          </div>

          <h1 className="auth-heading">
            {mode === 'signup' ? 'Create new account' : 'Log in to your account'}
          </h1>

          {error && (
            <div className="alert-error" role="alert" style={{ marginBottom: 12 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-clean-form" noValidate>
            {mode === 'signup' && (
              <div className="auth-input-wrap">
                <User size={16} className="auth-input-icon" />
                <input
                  id="auth-name"
                  type="text"
                  className="auth-clean-input"
                  placeholder="Name"
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}

            <div className="auth-input-wrap">
              <Mail size={16} className="auth-input-icon" />
              <input
                id="login-email"
                type="email"
                className="auth-clean-input"
                placeholder="Email"
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="auth-input-wrap">
              <Lock size={16} className="auth-input-icon" />
              <input
                id="login-password"
                type="password"
                className="auth-clean-input"
                placeholder={mode === 'signup' ? 'New password (min 6 chars)' : 'Password'}
                maxLength={100}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="auth-submit-row">
              <button type="submit" className="auth-submit-btn">
                {mode === 'signup' ? 'Sign up' : 'Log in'}
              </button>
            </div>
          </form>

          <p className="auth-switch-text">
            {mode === 'signup' ? 'Already a member? ' : "Don't have an account? "}
            <button
              type="button"
              className="auth-switch-link"
              onClick={() => {
                setMode(mode === 'signup' ? 'login' : 'signup');
                setError('');
              }}
            >
              {mode === 'signup' ? 'Log in' : 'Create account'}
            </button>
          </p>

        </div>
      </div>

      {/* Right Side: Soft Gray Feature Panel with Exam Image */}
      <div className="split-auth-right-clean">
        <div className="auth-right-inner">
          <div className="auth-right-image-frame">
            <img
              src="/images/teacher-checking.jpg"
              alt="Teachers checking handwritten student exam papers with a red pen"
              className="auth-right-image"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
