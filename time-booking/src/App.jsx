import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import AuthPage from "@/pages/AuthPage/AuthPage";
import SideBar from "@/components/SideBar/SideBar";
import pages from "@/config/pages";
import { useState } from "react";

function PrivateRoute({ isLogged, children }) {
  return isLogged ? children : <Navigate to="/auth" />;
  
}

function App() {
  const [isLogged, setIsLogged] = useState(false);
  const [username, setUsername] = useState("Admin");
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
          {pages.map((page) => {
            return (
              <Route
                path={page.path}
                element={
                  <PrivateRoute isLogged={isLogged}>
                    {page.content}
                  </PrivateRoute>
                }
              />
            );
          })}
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
