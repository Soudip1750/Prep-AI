import React from "react";
import "./BrandLogo.scss";

const BrandLogo = () => {
  return (
    <a href="/" className="brand-logo" aria-label="Go to Home">
      <img src="/logo.jpg" alt="App Logo" className="brand-logo__img" />
    </a>
  );
};

export default BrandLogo;
