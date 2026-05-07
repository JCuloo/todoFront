import { useState } from "react";
import api from "./api/axios";
import "./Login.css"; // 👈 dodaj CSS

export default function Login({ onLogin, onSwitchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      console.log(res.data.token);
      onLogin();
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={login}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="login-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="login-button">
          Log in
        </button>

        {error && <p className="error-text">{error}</p>}

        <p className="switch-text">
          Don't have an account?{" "}
          <span className="switch-link" onClick={onSwitchToRegister}>
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
}
