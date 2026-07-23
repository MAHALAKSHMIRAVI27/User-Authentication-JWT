import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/auth.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password.trim()) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/login", formData);

      alert(res.data.message);

      // For development (remove when email OTP works)
      if (res.data.otp) {
        alert(`Your OTP: ${res.data.otp}`);
      }

      navigate("/otp-verification", {
        state: {
          email: res.data.email,
        },
      });
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <div className="forgot-link">
          <Link to="/forgot-password">
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
        >
          {loading ? "Sending OTP..." : "Login"}
        </button>

        <p>
          Don't have an account?
          <Link to="/register">
            {" "}Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;