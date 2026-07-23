import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/otp.css";

function OTPVerification() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!otp) {
      alert("Please enter OTP");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/verify-otp", {
        email,
        otp,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert(res.data.message);

      navigate("/dashboard");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "OTP Verification Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      const res = await API.post("/auth/resend-otp", {
        email,
      });

      alert(res.data.message);
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to resend OTP"
      );
    }
  };

  return (
    <div className="otp-container">
      <form
        className="otp-card"
        onSubmit={handleVerify}
      >
        <h2>OTP Verification</h2>

        <p>
          Enter the OTP sent to
          <br />
          <strong>{email}</strong>
        </p>

        <input
          type="text"
          placeholder="Enter 6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          maxLength={6}
          required
        />

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Verifying..."
            : "Verify OTP"}
        </button>

        <button
          type="button"
          className="resend-btn"
          onClick={handleResend}
        >
          Resend OTP
        </button>
      </form>
    </div>
  );
}

export default OTPVerification;