import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignupForm({ onSwitch }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(false);

  const handleSignUp = () => {
    if (!username.trim()) return setError("Username is required");
    if (!password.trim()) return setError("Password is required");

    setError("");

    const newUser = { username, password };
    localStorage.setItem("user_" + username, JSON.stringify(newUser));

    setToast(true);
    setTimeout(() => setToast(false), 3000);

    setTimeout(() => navigate("/"), 1200);
  };

  return (
    <div>
      {toast && <div className="toast">Account created successfully!</div>}

      <h2>Create Account</h2>

      <input
        className="auth-input"
        placeholder="Choose a username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <div style={{ position: "relative" }}>
        <input
          className="auth-input"
          placeholder="Choose a password"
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

      <button className="auth-btn" onClick={handleSignUp}>
        Sign Up
      </button>

      <div className="auth-switch">
        Already have an account?{" "}
        <button onClick={onSwitch}>Login</button>
      </div>
    </div>
  );
}

export default SignupForm;
