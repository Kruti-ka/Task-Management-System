import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
    const { isAuthenticated } = useAuth();

    return (
        <div className="landing-page">
            <nav className="navbar">
                <div className="container">
                    <div className="nav-brand">
                        <h1>📋 TaskFlow</h1>
                    </div>
                    <div className="nav-links">
                        {isAuthenticated ? (
                            <Link to="/dashboard" className="btn btn-primary">
                                Go to Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-secondary">
                                    Login
                                </Link>
                                <Link to="/register" className="btn btn-primary">
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Manage Your Tasks
                            <span className="gradient-text"> Effortlessly</span>
                        </h1>
                        <p className="hero-subtitle">
                            A modern, secure task management system with role-based access control
                            and real-time updates. Built with cutting-edge technology.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/register" className="btn btn-primary btn-large">
                                Start Free Trial
                            </Link>
                            <Link to="/login" className="btn btn-outline btn-large">
                                Sign In
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="features">
                <div className="container">
                    <h2 className="section-title">Powerful Features</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">🔐</div>
                            <h3>Secure Authentication</h3>
                            <p>JWT-based authentication with bcrypt password hashing for maximum security</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">👥</div>
                            <h3>Role-Based Access</h3>
                            <p>Granular permissions with user and admin roles for better control</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">⚡</div>
                            <h3>Real-time Updates</h3>
                            <p>Instant synchronization across all your devices and team members</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📊</div>
                            <h3>Task Management</h3>
                            <p>Create, update, and track tasks with status indicators and filtering</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🚀</div>
                            <h3>Scalable Architecture</h3>
                            <p>Built with modern best practices for performance and scalability</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📱</div>
                            <h3>Responsive Design</h3>
                            <p>Beautiful UI that works seamlessly on desktop, tablet, and mobile</p>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <div className="container">
                    <p>&copy; 2026 TaskFlow. Built for Backend Developer Assignment.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
