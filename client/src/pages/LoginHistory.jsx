import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/loginHistory.css";

function LoginHistory() {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
useEffect(() => {
  const loadHistory = async () => {
    try {
      const res = await API.get("/auth/login-history");
      setHistory(res.data);
    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
        "Failed to load login history"
      );
    } finally {
      setLoading(false);
    }
  };

  loadHistory();
}, []);
  
  return (
    <div className="history-page">
      <div className="history-card">

        <h1>📜 Login History</h1>

        {loading ? (
          <p>Loading...</p>
        ) : history.length > 0 ? (
          history.map((item) => (
            <div
              className="history-item"
              key={item._id}
            >
              <h3>💻 {item.device}</h3>

              <p>
                🌐 <strong>IP Address:</strong> {item.ipAddress}
              </p>

              <p>
                📍 <strong>Location:</strong> {item.location}
              </p>

              <p>
                🕒{" "}
                {new Date(item.loginTime).toLocaleString()}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={
                    item.status === "Suspicious"
                      ? "danger"
                      : "success"
                  }
                >
                  {item.status}
                </span>
              </p>
            </div>
          ))
        ) : (
          <p>No login history found.</p>
        )}

        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>

      </div>
    </div>
  );
}

export default LoginHistory;