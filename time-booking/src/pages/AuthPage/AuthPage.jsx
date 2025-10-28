import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./AuthPage.css";

function AuthPage({ isLogged, setIsLogged, username, setUsername }) {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isLogged) navigate("/");
  }, [isLogged, navigate]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("All fields are required");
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
            onChange={(e) => setUsername(e.target.value)}
          />
          <label>Password:</label>
          <input
            type="text"
            placeholder="Type password"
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
