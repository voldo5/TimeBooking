import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { users } from "@/config/users";
import "./AuthPage.css";

function AuthPage({ isLogged, setIsLogged, username, setUsername }) {
  const navigate = useNavigate();
  const [password, setPassword] = useState("123");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isLogged) navigate("/");
  }, [isLogged, navigate]);

  function handleSubmit(e) {
    e.preventDefault();
    const user = users.find((user) => {
      return user.username === username && user.password === password;
    });

    if (!username.trim() || !password.trim()) {
      setError("All fields are required!!!");
      return;
    }

    if (!user) {
      setError("Wrong username or password!!!");
      return;
    }
    setError("");
    setIsLogged(true);
  }

  return (
    <div className="authPage">
      <div className="authConatainer">
        <h1> Login</h1>
        {/* {String(isLogged)} */}
        <form onSubmit={handleSubmit}>
          <label>Username:</label>
          <input
            type="text"
            placeholder="Type username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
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
