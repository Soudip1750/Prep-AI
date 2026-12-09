import React, { useState, useRef } from "react";
import "../style/home.scss";
import { useInterview } from "../hooks/useInterview";
import { useAuth } from "../../auth/hooks/useAuth";
import { useNavigate } from "react-router";
import Loader from "../../../components/Loader";

const MAX_JOB_DESC_LENGTH = 5000;

const Home = () => {
  const navigate = useNavigate();

  const { loading, generateReport, reports } = useInterview();
  const { handleLogout } = useAuth();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const resumeInputRef = useRef();

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    const resumeFile = resumeInputRef.current?.files?.[0];
    const data = await generateReport({
      jobDescription,
      selfDescription,
      resumeFile,
    });
    if (data?._id) {
      navigate(`/interview/${data._id}`);
    }
  };

  const onLogout = async () => {
    await handleLogout();
    navigate("/login");
  };

  if (loading) {
    return (
      <Loader
        message="Loading your interview plan..."
        subtext="Analyzing requirements and fetching your recent plans"
      />
    );
  }

  return (
    <main className="home">
      <button
        type="button"
        className="home__logout-btn"
        onClick={onLogout}
        aria-label="Logout"
      >
        <svg
          className="home__logout-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        <span>Logout</span>
      </button>

      <header className="home__header">
        <h1 className="home__title">
          Create Your Custom{" "}
          <span className="home__title-accent">Interview Plan</span>
        </h1>
        <p className="home__subtitle">
          Let our AI analyze the job requirements and your unique profile to
          build a winning strategy.
        </p>
      </header>

      <section className="home__card" aria-label="Interview Plan Builder">
        <form className="home__form" onSubmit={handleGenerateReport} noValidate>
          <div className="home__grid">
            {/* Left Column: Target Job Description */}
            <div className="home__column">
              <div className="home__section-header home__section-header--between">
                <div className="home__section-title-group">
                  <svg
                    className="home__icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                  </svg>
                  <h2 className="home__section-title">Target Job Description</h2>
                </div>
                <span className="home__badge home__badge--required" role="status">
                  REQUIRED
                </span>
              </div>

              <div className="home__textarea-wrapper">
                <label htmlFor="job-description" className="home__sr-only">
                  Target Job Description
                </label>
                <textarea
                  id="job-description"
                  name="jobDescription"
                  rows={14}
                  maxLength={MAX_JOB_DESC_LENGTH}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
                  className="home__textarea home__textarea--tall"
                />
                <span className="home__char-counter">
                  {jobDescription.length} / {MAX_JOB_DESC_LENGTH} chars
                </span>
              </div>
            </div>

            {/* Right Column: Your Profile */}
            <div className="home__column">
              <div className="home__section-header">
                <div className="home__section-title-group">
                  <svg
                    className="home__icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <h2 className="home__section-title">Your Profile</h2>
                </div>
              </div>

              {/* Upload Resume */}
              <div className="home__field-group">
                <div className="home__label-row">
                  <span className="home__label">Upload Resume</span>
                  <span
                    className="home__badge home__badge--highlight"
                    role="status"
                  >
                    BEST RESULTS
                  </span>
                </div>

                <label htmlFor="resume-upload" className="home__dropzone">
                  <input
                    id="resume-upload"
                    name="resume"
                    type="file"
                    ref={resumeInputRef}
                    accept=".pdf,.docx"
                    className="home__sr-only"
                  />
                  <svg
                    className="home__dropzone-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 16l-4-4-4 4" />
                    <path d="M12 12v9" />
                    <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                  </svg>
                  <span className="home__dropzone-title">
                    Click to upload or drag &amp; drop
                  </span>
                  <span className="home__dropzone-subtitle">
                    PDF or DOCX (Max 5MB)
                  </span>
                </label>
              </div>

              {/* OR Divider */}
              <div className="home__divider" role="separator" aria-label="or">
                <span className="home__divider-line" />
                <span className="home__divider-text">OR</span>
                <span className="home__divider-line" />
              </div>

              {/* Quick Self-Description */}
              <div className="home__field-group">
                <label htmlFor="self-description" className="home__label">
                  Quick Self-Description
                </label>
                <textarea
                  id="self-description"
                  name="selfDescription"
                  rows={4}
                  value={selfDescription}
                  onChange={(e) => setSelfDescription(e.target.value)}
                  placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                  className="home__textarea"
                />
              </div>

              {/* Info Banner */}
              <div
                className="home__banner"
                role="region"
                aria-label="Profile requirement notice"
              >
                <svg
                  className="home__banner-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                <p className="home__banner-text">
                  Either a <strong>Resume</strong> or a{" "}
                  <strong>Self Description</strong> is required to generate a
                  personalized plan.
                </p>
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <footer className="home__footer">
            <p className="home__footer-note">
              AI-Powered Strategy Generation • Approx 30s
            </p>

            <button type="submit" className="home__submit-btn">
              <svg
                className="home__submit-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25L19 9zm-7.5.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5zM19 15l-1.25 2.75L15 19l2.75 1.25L19 23l1.25-2.75L23 19l-2.75-1.25L19 15z" />
              </svg>
              <span>Generate My Interview Strategy</span>
            </button>
          </footer>
        </form>
      </section>

      {/* Recent Reports List */}
      {reports?.length > 0 && (
        <section className="recent-reports">
          <h2>My Recent Interview Plans</h2>
          <ul className="reports-list">
            {reports.map((report) => (
              <li
                key={report._id}
                className="report-item"
                onClick={() => navigate(`/interview/${report._id}`)}
              >
                <h3>{report.title || "Untitled Position"}</h3>
                <p className="report-meta">
                  Generated on{" "}
                  {new Date(report.createdAt).toLocaleDateString()}
                </p>
                <p
                  className={`match-score ${
                    report.matchScore >= 80
                      ? "score--high"
                      : report.matchScore >= 60
                      ? "score--mid"
                      : "score--low"
                  }`}
                >
                  Match Score: {report.matchScore}%
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
};

export default Home;
