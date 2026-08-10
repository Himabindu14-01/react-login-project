import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "../App.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedEmail = localStorage.getItem("email");
    const savedPassword = localStorage.getItem("password");

    if (!savedEmail || !savedPassword) {
      setError("No account found. Please create an account first.");
      return;
    }

    if (email !== savedEmail || password !== savedPassword) {
      setError("Invalid email or password.");
      return;
    }

    // User is now logged in
    localStorage.setItem("isLoggedIn", "true");

    navigate("/home");
  };

  return (
    <div className="container">
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email Address"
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
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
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

        <button type="submit">Login</button>
      </form>
      <p>
  <Link to="/forgot-password" className="link">
    Forgot Password?
  </Link>
</p>

      <p>
        Don't have an account?{" "}
        <Link to="/" className="link">
          Create Account
        </Link>
      </p>
    </div>
  );
}

export default Login;