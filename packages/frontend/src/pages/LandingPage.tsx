import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    const userEmail = localStorage.getItem('email');
    setIsLoggedIn(!!userId);
    setEmail(userEmail || '');
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    setIsLoggedIn(false);
    setEmail('');
  };

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">📋</span>
            <span className="logo-text">WebStudio</span>
          </div>
          <div className="nav-links">
            {isLoggedIn ? (
              <>
                <span className="user-email">{email}</span>
                <button onClick={() => navigate('/dashboard')} className="btn-primary">
                  Dashboard
                </button>
                <button onClick={handleLogout} className="btn-secondary">
                  Logout
                </button>
              </>
            ) : (
              <>
                <button onClick={() => navigate('/login')} className="btn-primary">
                  Login
                </button>
                <button onClick={() => navigate('/login')} className="btn-secondary">
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Professional Website Requirements Analysis</h1>
          <p className="hero-subtitle">
            Streamline your project planning with our comprehensive requirements form system
          </p>
          <div className="hero-buttons">
            <button 
              onClick={() => isLoggedIn ? navigate('/dashboard') : navigate('/login')} 
              className="btn-hero btn-primary-large"
            >
              {isLoggedIn ? 'Open Dashboard' : 'Get Started'} →
            </button>
            <button className="btn-hero btn-secondary">
              Learn More
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-graphic">
            <div className="graphic-card">
              <div className="graphic-icon">📊</div>
            </div>
            <div className="graphic-card">
              <div className="graphic-icon">📝</div>
            </div>
            <div className="graphic-card">
              <div className="graphic-icon">✓</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="features-container">
          <h2>Why Choose WebStudio?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📋</div>
              <h3>Comprehensive Forms</h3>
              <p>Detailed multi-section forms covering all project requirements</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Real-time Progress</h3>
              <p>Track completion status and progress at a glance</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure & Reliable</h3>
              <p>Enterprise-grade security with encrypted data storage</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Analytics Ready</h3>
              <p>Export and analyze requirements for better planning</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Beautiful Design</h3>
              <p>Intuitive interface with modern, responsive design</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Quick Deploy</h3>
              <p>Get started in minutes with Docker setup</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Sections Preview */}
      <section className="sections-preview">
        <div className="sections-container">
          <h2>What Can You Define?</h2>
          <div className="sections-grid">
            <div className="section-preview">
              <span className="section-emoji">📋</span>
              <h4>Project Info</h4>
              <p>Name, goals, budget, timeline</p>
            </div>
            <div className="section-preview">
              <span className="section-emoji">⭐</span>
              <h4>Features</h4>
              <p>Priority-based feature list</p>
            </div>
            <div className="section-preview">
              <span className="section-emoji">⚙️</span>
              <h4>Technology</h4>
              <p>Tech stack & preferences</p>
            </div>
            <div className="section-preview">
              <span className="section-emoji">🎨</span>
              <h4>Design</h4>
              <p>Style, colors, accessibility</p>
            </div>
            <div className="section-preview">
              <span className="section-emoji">💰</span>
              <h4>Budget</h4>
              <p>Resources & costs</p>
            </div>
            <div className="section-preview">
              <span className="section-emoji">📅</span>
              <h4>Timeline</h4>
              <p>Milestones & delivery dates</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Create your first requirements analysis form today</p>
          <button 
            onClick={() => navigate('/dashboard')} 
            className="btn-cta"
          >
            Create New Form
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>WebStudio</h4>
            <p>Professional website requirements analysis</p>
          </div>
          <div className="footer-section">
            <h4>Product</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#docs">Documentation</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#privacy">Privacy</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Connect</h4>
            <div className="social-links">
              <a href="#twitter">Twitter</a>
              <a href="#github">GitHub</a>
              <a href="#linkedin">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 WebStudio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
