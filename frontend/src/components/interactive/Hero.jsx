import React from "react";

export const Hero = () => {
  return (
    <section className="hero-nelden">
      <div className="hero-background">
        <div className="hero-video">
          <video autoPlay muted loop playsInline>
            <source src="https://cdn.pixabay.com/video/2023/03/23/160254_1.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay" />
        </div>
      </div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-line">Italian Industrial</span>
            <span className="title-line accent">Excellence</span>
          </h1>
          <p className="hero-subtitle">Official representative of leading Italian equipment manufacturers in Russia</p>
          <div className="hero-actions">
            <a href="#equipment" className="inline-flex items-center h-11 px-5 rounded-lg text-white" style={{ backgroundColor: "var(--primary-navy)" }}>
              <span>Explore Equipment</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="ml-2"><path d="M4 10H16M16 10L10 4M16 10L10 16" stroke="currentColor" strokeWidth="2"/></svg>
            </a>
            <a href="#contacts" className="inline-flex items-center h-11 px-5 rounded-lg border" style={{ borderColor: "#ffffff80", color: "#ffffff" }}>
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
