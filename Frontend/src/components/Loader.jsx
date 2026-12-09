import React from "react";
import "../features/interview/style/Loader.scss";

const Loader = ({
  message = "Loading...",
  subtext = "",
  overlay = false,
}) => {
  const content = (
    <div className="loader__card" role="status" aria-live="polite">
      <div className="loader__spinner" aria-hidden="true">
        <span className="loader__ring loader__ring--outer" />
        <span className="loader__ring loader__ring--inner" />
        <span className="loader__core" />
      </div>

      <div className="loader__text-group">
        <p className="loader__message">{message}</p>
        {subtext && <p className="loader__subtext">{subtext}</p>}
      </div>

      <div className="loader__bar" aria-hidden="true">
        <div className="loader__bar-fill" />
      </div>
    </div>
  );

  if (overlay) {
    return <div className="loader loader--overlay">{content}</div>;
  }

  return <main className="loader">{content}</main>;
};

export default Loader;
