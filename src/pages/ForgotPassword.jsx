import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "../App.css";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedEmail = localStorage.getItem("email");

    if (email !== savedEmail) {
      setError("This email is not registered.");
      setSuccess("");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must contain at least 8 characters.");
      setSuccess("");
      return;
    }

    localStorage.setItem("password", newPassword);

    setError("");
    setSuccess("Password changed successfully!");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="container">
      <h1>Reset Password 🔐</h1>

      <p>Enter your registered email and create a new password.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Registered Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          required
        />

        <div className="password-box">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => {
              setNewPassword(e.target.value);
              setError("");
            }}
            required
          />

          <button
            type="button"
            className="eye-button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {success && <p className="success">{success}</p>}

        <button type="submit">Reset Password</button>
      </form>

      <p>
        Remember your password?{" "}
        <Link to="/login" className="link">
          Login
        </Link>
      </p>
    </div>
  );
}

export default ForgotPassword;