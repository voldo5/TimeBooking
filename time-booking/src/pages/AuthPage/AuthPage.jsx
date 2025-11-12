import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
// import { users } from "@/config/users";
import "./AuthPage.css";

function AuthPage({ isLogged, setIsLogged, setUser, users }) {
  const navigate = useNavigate();
  const [password, setPassword] = useState("123");
  const [userName, setUserName] = useState("Admin");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isLogged) navigate("/");
  }, [isLogged, navigate]);

  function handleSubmit(e) {
    e.preventDefault();
    const user = users.find((user) => {
      return user.username === userName && user.password === password;
    });

    if (!userName.trim() || !password.trim()) {
      setError("All fields are required!!!");
      return;
    }

    if (!user) {
      setError("Wrong username or password!!!");
      return;
    }

    setUser(user);
    setError("");
    setIsLogged(true);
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
