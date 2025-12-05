import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import AuthService from "@services/authService";
import { useUserStore } from "@store/store";
import "./AuthPage.css";

function AuthPage({ isLogged, setIsLogged }) {
  const navigate = useNavigate();
  const [password, setPassword] = useState("123");
  const [userName, setUserName] = useState("Admin");
  const [error, setError] = useState("");
  const setAuthUser = useUserStore((state) => state.setAuthUser);

  useEffect(() => {
    if (isLogged) navigate("/");
  }, [isLogged, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!userName.trim() || !password.trim()) {
      setError("All fields are required!!!");
      return;
    }

    const user = await AuthService.loginUser(
      { username: userName, password },
      setError
    );
    if (user) {
      setAuthUser(user);
      setIsLogged(true);
    }
  }

  return (
    <div className="authPage">
      <div className="authConatainer">
        <h1> Login</h1>
        <form onSubmit={handleSubmit}>
          <label>Username:</label>
          <input
            type="text"
            placeholder="Type username"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
          <label>Password:</label>
          <input
            type="text"
            placeholder="Type password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <div style={{ color: "red" }}>{error}</div>}
          <input type="submit" value="Submit" />
        </form>
      </div>
    </div>
  );
}

export default AuthPage;
