import { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Todos from "./Todos";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));
  const [showRegister, setShowRegister] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    setLoggedIn(false);
  };

  return (
    <div>
      {!loggedIn ? (
        showRegister ? (
          <Register
            onRegister={() => setLoggedIn(true)}
            onSwitchToLogin={() => setShowRegister(false)}
          />
        ) : (
          <Login
            onLogin={() => setLoggedIn(true)}
            onSwitchToRegister={() => setShowRegister(true)}
          />
        )
      ) : (
        <>
          <div className="LogoutWrapper">
            <button className="LogoutBtn" onClick={logout}>
              Logout
            </button>
          </div>
          <Todos />
        </>
      )}
    </div>
  );
}

export default App;
