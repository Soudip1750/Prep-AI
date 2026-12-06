import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import "../auth.form.scss";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
  const { loading, handleLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleLogin({ email, password });
    navigate("/");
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
          Welcome <span className="auth__title-accent">Back</span>
        </h1>
        <p className="auth__subtitle">
          Sign in to access your custom AI-powered interview strategies and
          profile.
        </p>
      </header>

      <section className="auth__card" aria-label="Login Form">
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
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                  <polyline points="10 17 15 12 10 7" />
                  <line x1="15" y1="12" x2="3" y2="12" />
                </svg>
                <h2 className="auth__section-title">Account Login</h2>
              </div>
              <span className="auth__badge auth__badge--highlight">
                SIGN IN
              </span>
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
              Don&apos;t have an account?{" "}
              <Link to="/register" className="auth__link">
                Register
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
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
              <span>Login</span>
            </button>
          </footer>
        </form>
      </section>
    </main>
  );
};

export default Login;
