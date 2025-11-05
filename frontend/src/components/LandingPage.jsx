import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/LandingPage.css';

const LandingPage = () => {
  return (
    <div className="frame" role="main">
      <div className="left">
        <div className="brand">
          <div className="logo">OEP</div>
          <div>
            <h1>Online Exam Portal</h1>
            <p className="lead">Secure and efficient examination platform</p>
          </div>
        </div>

        <div className="section">
          <div className="section-title">Get Started</div>
          <div className="small">Select your role below to continue.</div>
          <div className="roles">
            <Link to="/student" className="role">Student Login</Link>
            <Link to="/faculty" className="role">Faculty Login</Link>
            <Link to="/reexam" className="role">Re-Exam Login</Link>
          </div>
        </div>

        <div className="section">
          <div className="section-title">Quick Instructions</div>
          <ul className="instructions">
            <li>Enter your Registration Number and the OTP provided by your faculty.</li>
            <li>Use a desktop or laptop with a stable internet connection.</li>
            <li>Switching tabs may auto-submit your exam.</li>
            <li>Submit before the time limit ends to avoid auto-submission.</li>
          </ul>
        </div>
      </div>

      <div className="right">
        <h2>Welcome</h2>
        <p>To The Exam Portal</p>
        <p className="footer">Secure • Reliable • Efficient</p>
      </div>
    </div>
  );
};

export default LandingPage;
