import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import MainPage from "./pages/MainPage/MainPage";
import DatePage from "./pages/DatePage/DatePage";
import AuthPage from "./pages/AuthPage/AuthPage";
import SideBar from "./components/SideBar/SideBar";
import { useState } from "react";

function PrivateRoute({ isLogged, children }) {
  return isLogged ? children : <Navigate to="/auth" />;
}

function App() {
  const [isLogged, setIsLogged] = useState(false);
  const [username, setUsername] = useState("");
  return (
    <Router>
      {isLogged && <SideBar username={username} />}
      <main
        style={{
          marginLeft: isLogged ? "290px" : "0px",
          padding: isLogged ? "20px" : "0px",
        }}
      >
        <Routes>
          <Route
            path="/"
            element={
              <PrivateRoute isLogged={isLogged}>
                <MainPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/date"
            element={
              <PrivateRoute isLogged={isLogged}>
                <DatePage />
              </PrivateRoute>
            }
          />
          <Route
            path="/auth"
            element={
              <AuthPage
                isLogged={isLogged}
                setIsLogged={setIsLogged}
                username={username}
                setUsername={setUsername}
              />
            }
          />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
