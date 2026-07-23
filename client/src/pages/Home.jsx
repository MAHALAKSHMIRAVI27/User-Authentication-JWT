import { Link, Navigate } from "react-router-dom";
import "../styles/home.css";

function Home() {
  const token = localStorage.getItem("token");

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="home">

      <div className="hero">

        <h1>🔐 JWT Authentication System</h1>

        <p>
          A secure Full Stack Authentication System built using
          React.js, Node.js, Express.js and MongoDB.
        </p>

        <div className="buttons">
          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>

          <Link to="/register">
            <button className="register-btn">Register</button>
          </Link>
        </div>

      </div>

      <div className="features">

        <div className="card">
          <h2>🔑 Secure Login</h2>
          <p>JWT Authentication with encrypted passwords.</p>
        </div>

        <div className="card">
          <h2>🛡 Protected Routes</h2>
          <p>Only authenticated users can access private pages.</p>
        </div>

        <div className="card">
          <h2>👤 User Profile</h2>
          <p>View and update your profile securely.</p>
        </div>

        <div className="card">
          <h2>📜 Login History</h2>
          <p>Track browser, device, login date and time.</p>
        </div>

        <div className="card">
          <h2>⚠️ Suspicious Login Detection</h2>
          <p>Monitor unusual login attempts and devices.</p>
        </div>

        <div className="card">
          <h2>🔒 Change Password</h2>
          <p>Update your password securely using bcrypt hashing.</p>
        </div>

      </div>

    </div>
  );
}

export default Home;