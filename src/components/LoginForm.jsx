import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginForm({ onSwitch }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!username.trim()) return setError("Username is required");
    if (!password.trim()) return setError("Password is required");

    setError("");

    localStorage.setItem("loggedUser", "true");
    localStorage.setItem("loggedUsername", username);

    navigate("/todo");
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        className="auth-input"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <div style={{ position: "relative" }}>
        <input
          className="auth-input"
          placeholder="Password"
          type={showPass ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="button"
          onClick={() => setShowPass(!showPass)}
          style={{
            position: "absolute",
            right: "10px",
            top: "12px",
            background: "none",
            border: "none",
            color: "#fff",
            cursor: "pointer"
          }}
        >
          {showPass ? "Hide" : "Show"}
        </button>
      </div>

      {error && <div className="error-text">{error}</div>}

      <button className="auth-btn" onClick={handleLogin}>
        Login
      </button>

      <div className="auth-switch">
        Don't have an account?{" "}
        <button onClick={onSwitch}>Sign Up</button>
      </div>
    </div>
  );
}

export default LoginForm;
