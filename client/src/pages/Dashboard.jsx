import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

function Dashboard() {

  const navigate = useNavigate();
const [user, setUser] = useState(
  JSON.parse(localStorage.getItem("user")) || {}
);

const [loginHistory, setLoginHistory] = useState([]);

   
useEffect(() => {
  const loadData = async () => {
    try {
      const [profileRes, historyRes] = await Promise.all([
        API.get("/auth/profile"),
        API.get("/auth/login-history"),
      ]);

      setUser(profileRes.data);
      localStorage.setItem(
        "user",
        JSON.stringify(profileRes.data)
      );

      setLoginHistory(historyRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  loadData();
}, []);
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard">

      <Navbar />

      <div className="dashboard-content">

        {/* Welcome */}
        <div className="welcome-card">
          <h1>👋 Welcome, {user.name}</h1>
          <p>Welcome to your secure JWT Authentication Dashboard.</p>
        </div>

        {/* Dashboard Statistics */}
        <div className="stats-container">

          <div className="stat-card">
            <h2>👤</h2>

            <img
  src={
    user.avatar
      ? user.avatar
      : "/avatar.jpg"
  }
  alt="Profile"
  className="dashboard-avatar"
/>
 

            <h3>Total Logins</h3>
            <p>{loginHistory.length}</p>
          </div>

          <div className="stat-card">
            <h2>🟢</h2>
            <h3>Last Login</h3>
            <p>
  {loginHistory.length > 0
    ? new Date(loginHistory[0].loginTime).toLocaleString()
    : "No Login"}
</p>
          </div>

          <div className="stat-card">
            <h2>🚨</h2>
            <h3>Suspicious Logins</h3>
            <p>
              {
                loginHistory.filter(
                  item => item.status === "Suspicious"
                ).length
              }
            </p>
          </div>

          <div className="stat-card">
            <h2>💻</h2>
            <h3>Current Device</h3>
            <p>
  {loginHistory.length > 0
    ? loginHistory[0].device
    : "Unknown"}
</p>
          </div>

        </div>

        {/* Profile */}
        <div className="dashboard-card">

          <h2>👤 User Profile</h2>

          <div className="profile-details">
            <p><b>Name:</b> {user.name}</p>
            <p><b>Email:</b> {user.email}</p>
            <p><b>Account Status:</b> Active ✅</p>
          </div>

          <button onClick={() => navigate("/profile")}>
            Edit Profile
          </button>

        </div>

        {/* Login History */}
        <div className="dashboard-card">

          <h2>📜 Login History</h2>

          {loginHistory.map((login, index) => (

            <div className="login-item" key={index}>

              <p>💻 Device: {login.device}</p>

              <p>📍 Location: {login.location}</p>

              <p>⏰ Time: {new Date(login.loginTime).toLocaleString()}</p>

              <p>
                Status:
                <span className="success">
                  {" "}{login.status}
                </span>
              </p>

            </div>

          ))}

        </div>

        {/* Security */}
        <div className="dashboard-card">

          <h2>🚨 Suspicious Login Status</h2>

          <div className="security-status">

            {loginHistory.some(
              item => item.status === "Suspicious"
            ) ? (
              <>
                <h3>🔴 Suspicious Login Detected</h3>
                <p>Please review your recent login activity.</p>
              </>
            ) : (
              <>
                <h3>🟢 No Suspicious Activity Detected</h3>
                <p>Your account is secure.</p>
              </>
            )}

          </div>

        </div>

        {/* Logout */}
        <div className="logout-section">

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;