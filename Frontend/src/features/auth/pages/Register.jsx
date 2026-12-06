import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import "../auth.form.scss";
import { useAuth } from "../hooks/useAuth";

const Register = () => {
  const navigate = useNavigate();
  const { loading, handleRegister } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleRegister({ username, email, password });
    navigate("/login");
  };

  if (loading) {
    return (
      <main className="auth">
        <div className="auth__loading" role="status" aria-live="polite">
          <svg
            className="auth__loading-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
          <span>The page is loading...</span>
        </div>
      </main>
    );
  }

  return (
    <main className="auth">
      <header className="auth__header">
        <h1 className="auth__title">
          Create Your <span className="auth__title-accent">Account</span>
        </h1>
        <p className="auth__subtitle">
          Join to generate personalized interview plans tailored to your target
          roles.
        </p>
      </header>

      <section className="auth__card" aria-label="Register Form">
        <form className="auth__form" onSubmit={handleSubmit}>
          <div className="auth__body">
            <div className="auth__section-header auth__section-header--between">
              <div className="auth__section-title-group">
                <svg
                  className="auth__icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <line x1="20" y1="8" x2="20" y2="14" />
                  <line x1="23" y1="11" x2="17" y2="11" />
                </svg>
                <h2 className="auth__section-title">Account Details</h2>
              </div>
              <span className="auth__badge auth__badge--highlight">
                SIGN UP
              </span>
            </div>

            <div className="auth__field-group">
              <label htmlFor="username" className="auth__label">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="auth__input"
              />
            </div>

            <div className="auth__field-group">
              <label htmlFor="email" className="auth__label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="auth__input"
              />
            </div>

            <div className="auth__field-group">
              <label htmlFor="password" className="auth__label">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="auth__input"
              />
            </div>
          </div>

          <footer className="auth__footer">
            <p className="auth__footer-note">
              Already have an account?{" "}
              <Link to="/login" className="auth__link">
                Login
              </Link>
            </p>

            <button type="submit" className="auth__submit-btn">
              <svg
                className="auth__submit-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
              <span>Register</span>
            </button>
          </footer>
        </form>
      </section>
    </main>
  );
};

export default Register;
