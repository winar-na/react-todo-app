import { useState } from "react";
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";

function AuthPage() {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <div className="auth-card">
      <h1 className="brand">Task Manager</h1>

      {isSignup ? (
        <SignupForm onSwitch={() => setIsSignup(false)} />
      ) : (
        <LoginForm onSwitch={() => setIsSignup(true)} />
      )}
    </div>
  );
}

export default AuthPage;
