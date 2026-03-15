import { useState } from 'react';
import './WelcomePage.css';

function WelcomePage({ onStart }) {
  return (
    <div className="welcome-container">
      <h1>Welcome to Innocent Lunika's Basic Resume Builder</h1>
      <h2>Basic skills used</h2>
      <ul className="skills-list">
        <li>React js</li>
        <li>Javascript</li>
      </ul>
      <button className="start-button" onClick={onStart}>
        Get Started
      </button>
      <p className="footer">&copy; Zipho Innocent Lunika 2026</p>
    </div>
  );
}

export default WelcomePage;