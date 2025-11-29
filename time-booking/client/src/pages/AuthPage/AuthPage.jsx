import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
// import { users } from "@/config/users";
import "./AuthPage.css";

const BaseUrl = "http://localhost:5000/server";

function AuthPage({ isLogged, setIsLogged, setUser }) {
  const navigate = useNavigate();
  const [password, setPassword] = useState("123");
  const [userName, setUserName] = useState("Admin");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isLogged) navigate("/");
  }, [isLogged, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    // const user = users.find((user) => {
    //   return user.username === userName && user.password === password;
    // });

    if (!userName.trim() || !password.trim()) {
      setError("All fields are required!!!");
      return;
    }

    try {
      const response = await fetch(`${BaseUrl}/login`, {
        method: "POST",
        body: JSON.stringify({ username: userName, password }),
        headers: { "Content-type": "application/json" },
      });
      if (!response.ok) {
        setError("Wrong username or password!!!");
        return;
      }
      const user = await response.json();
      setUser(user);
      setIsLogged(true);
    } catch (e) {
      console.log({ message: e.message });
      setError("Network error! Check connection!!!");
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
