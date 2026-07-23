import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import "../styles/resetpassword.css";

function ResetPassword() {

  const navigate = useNavigate();
  const { token } = useParams();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  try {
    setLoading(true);

    const res = await API.post(
      `/auth/reset-password/${token}`,
      {
        password,
      }
    );

    alert(res.data.message);

    navigate("/login");
  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Password Reset Failed"
    );
  } finally {
    setLoading(false);
  }
};
     


  return (

    <div className="reset-container">

      <div className="reset-card">

        <h1>🔒 Reset Password</h1>

        <p>

          Enter your new password.

        </p>

        <form onSubmit={handleSubmit}>

          <label>New Password</label>

          <input

            type="password"

            placeholder="Enter New Password"

            value={password}

            onChange={(e)=>setPassword(e.target.value)}

            required

          />

          <label>Confirm Password</label>

          <input

            type="password"

            placeholder="Confirm Password"

            value={confirmPassword}

            onChange={(e)=>setConfirmPassword(e.target.value)}

            required

          />

          <button

            type="submit"

            disabled={loading}

          >

            {

              loading

              ? "Updating..."

              : "Reset Password"

            }

          </button>

        </form>

      </div>

    </div>

  );

}

export default ResetPassword;