import React from "react";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-group" aria-label="GetMyServ Home">
          <img
            src="/getmyserv-logo.svg"
            alt="GetMyServ"
            width={34}
            height={34}
            className="brand-logo"
          />
          <div>
            <span className="brand-name">GetMyServ</span>
            <p className="brand-tagline">Local services across the UAE</p>
          </div>
        </a>
        <a href="#request-form-section" className="header-cta">
          New Request
        </a>
      </div>
    </header>
  );
}
