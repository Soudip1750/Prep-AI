import React, { useState } from "react";
import { useParams, useNavigate } from "react-router";
import "../style/interview.scss";
import { useInterview } from "../hooks/useInterview";
import Loader from "../../../components/Loader";



const SECTIONS = [
  { id: "technical", label: "Technical Questions" },
  { id: "behavioral", label: "Behavioral Questions" },
  { id: "roadmap", label: "Road Map" },
];

const RING_RADIUS = 42;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const getMatchScoreLabel = (score) => {
  if (score >= 80) return "Strong match for this role";
  if (score >= 60) return "Good match — room to grow";
  return "Needs targeted preparation";
};

const getSeverityClass = (severity) => {
  if (severity === "high") return "interview__gap-pill--high";
  if (severity === "medium") return "interview__gap-pill--medium";
  return "interview__gap-pill--low";
};

function Interview() {
  const [activeSection, setActiveSection] = useState("technical");
  const [openQuestionKey, setOpenQuestionKey] = useState(null);
  const { interviewId } = useParams();
  const navigate = useNavigate();
  const { report, loading, getResumePdf } = useInterview();

  if (loading && !report) {
    return (
      <Loader
        message="Loading your interview report..."
        subtext="Fetching questions, skill gaps, and preparation road map"
      />
    );
  }

  if (!report) {
    return (
      <main className="interview">
        <div className="interview__empty">
          <h1>Interview report not found.</h1>
          <button
            type="button"
            className="interview__back-btn"
            onClick={() => navigate("/")}
          >
            <svg
              className="interview__back-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Back to Home</span>
          </button>
        </div>
      </main>
    );
  }

  const matchScore = Math.max(0, Math.min(100, report?.matchScore ?? 0));
  const strokeDashoffset =
    RING_CIRCUMFERENCE - (matchScore / 100) * RING_CIRCUMFERENCE;

  const technicalQuestions = report?.technicalQuestions ?? [];
  const behavioralQuestions = report?.behavioralQuestions ?? [];
  const skillGaps = report?.skillGaps ?? [];
  const preparationPlan = report?.preparationPlan ?? [];

  const handleSectionChange = (sectionId) => {
    setActiveSection(sectionId);
    setOpenQuestionKey(null);
  };

  const toggleQuestion = (key) => {
    setOpenQuestionKey((prev) => (prev === key ? null : key));
  };

  const renderSectionIcon = (sectionId) => {
    if (sectionId === "technical") {
      return (
        <svg
          className="interview__nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    }

    if (sectionId === "behavioral") {
      return (
        <svg
          className="interview__nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    }

    return (
      <svg
        className="interview__nav-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polygon points="3 11 22 2 13 21 11 13 3 11" />
      </svg>
    );
  };

  const renderQuestions = (questions, prefix) => (
    <div className="interview__question-list">
      {questions.map((item, index) => {
        const key = `${prefix}-${index}`;
        const isOpen = openQuestionKey === key;

        return (
          <article
            key={key}
            className={`interview__question-card ${
              isOpen ? "interview__question-card--open" : ""
            }`}
          >
            <button
              type="button"
              className="interview__question-trigger"
              aria-expanded={isOpen}
              onClick={() => toggleQuestion(key)}
            >
              <div className="interview__question-head">
                <span className="interview__q-badge">Q{index + 1}</span>
                <span className="interview__question-text">
                  {item.question}
                </span>
              </div>

              <svg
                className={`interview__chevron ${
                  isOpen ? "interview__chevron--rotated" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {isOpen && (
              <div className="interview__question-body">
                <div className="interview__detail-block">
                  <span className="interview__detail-label">Intention</span>
                  <p className="interview__detail-text">{item.intention}</p>
                </div>

                <div className="interview__detail-block">
                  <span className="interview__detail-label">
                    Recommended Answer Strategy
                  </span>
                  <p className="interview__answer-box">{item.answer}</p>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );

  const renderRoadMap = () => (
    <div className="interview__roadmap-list">
      {preparationPlan.map((plan) => (
        <article
          key={plan._id ?? `day-${plan.day}`}
          className="interview__day-card"
        >
          <div className="interview__day-header">
            <span className="interview__day-badge">Day {plan.day}</span>
            <h3 className="interview__day-focus">{plan.focus}</h3>
          </div>

          <ul className="interview__task-list">
            {(plan.tasks ?? []).map((task, idx) => (
              <li key={idx} className="interview__task-item">
                <span className="interview__task-bullet" aria-hidden="true" />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );

  const activeTitle =
    activeSection === "technical"
      ? "Technical Questions"
      : activeSection === "behavioral"
      ? "Behavioral Questions"
      : "Preparation Road Map";

  const activeCountText =
    activeSection === "technical"
      ? `${technicalQuestions.length} questions`
      : activeSection === "behavioral"
      ? `${behavioralQuestions.length} questions`
      : `${preparationPlan.length} days`;

  return (
    <main className="interview">
      {loading && (
        <Loader
          overlay
          message="Generating your resume PDF..."
          subtext="Tailoring a one-page ATS-friendly resume for this role"
        />
      )}
      <section className="interview__card" aria-label="Interview Preparation">
        {/* Left Navigation Sidebar */}
        <aside className="interview__nav" aria-label="Report sections">
          <div className="interview__nav-top">
            <button
              type="button"
              className="interview__back-btn"
              onClick={() => navigate("/")}
            >
              <svg
                className="interview__back-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Back to Home</span>
            </button>

            <span className="interview__sidebar-label">Sections</span>
            <nav className="interview__nav-list">
              {SECTIONS.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleSectionChange(section.id)}
                    className={`interview__nav-item ${
                      isActive ? "interview__nav-item--active" : ""
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {renderSectionIcon(section.id)}
                    <span>{section.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="interview__nav-footer">
            <button
              type="button"
              className="interview__pdf-btn"
              disabled={loading}
              onClick={() => getResumePdf(report?._id || interviewId)}
            >
              <svg
                className="interview__pdf-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <path d="M12 18v-6" />
                <path d="M9 15l3 3 3-3" />
              </svg>
              <span>
                {loading ? "Generating PDF..." : "Download Resume PDF"}
              </span>
            </button>
          </div>
        </aside>

        {/* Center Main Content */}
        <section className="interview__main" aria-live="polite">
          <header className="interview__main-header">
            <h1 className="interview__main-title">{activeTitle}</h1>
            <span className="interview__count-badge">{activeCountText}</span>
          </header>

          {activeSection === "technical" &&
            renderQuestions(technicalQuestions, "tech")}
          {activeSection === "behavioral" &&
            renderQuestions(behavioralQuestions, "behav")}
          {activeSection === "roadmap" && renderRoadMap()}
        </section>

        {/* Right Sidebar: Match Score & Skill Gaps */}
        <aside className="interview__aside" aria-label="Match summary">
          <div className="interview__aside-section">
            <span className="interview__sidebar-label">Match Score</span>
            <div className="interview__score-box">
              <div className="interview__score-ring-wrap">
                <svg
                  className="interview__score-ring"
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                >
                  <circle
                    className="interview__score-track"
                    cx="50"
                    cy="50"
                    r={RING_RADIUS}
                  />
                  <circle
                    className="interview__score-progress"
                    cx="50"
                    cy="50"
                    r={RING_RADIUS}
                    strokeDasharray={RING_CIRCUMFERENCE}
                    strokeDashoffset={strokeDashoffset}
                  />
                </svg>
                <div className="interview__score-value">
                  <span className="interview__score-number">{matchScore}</span>
                  <span className="interview__score-percent">%</span>
                </div>
              </div>
              <p className="interview__score-caption">
                {getMatchScoreLabel(matchScore)}
              </p>
            </div>
          </div>

          <div className="interview__aside-divider" aria-hidden="true" />

          <div className="interview__aside-section">
            <span className="interview__sidebar-label">Skill Gaps</span>
            <div className="interview__gaps-list">
              {skillGaps.map((gap, index) => (
                <div
                  key={`${gap.skill}-${index}`}
                  className={`interview__gap-pill ${getSeverityClass(
                    gap.severity
                  )}`}
                >
                  <span className="interview__gap-skill">{gap.skill}</span>
                  {gap.severity && (
                    <span className="interview__gap-severity">
                      {gap.severity}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default Interview;
