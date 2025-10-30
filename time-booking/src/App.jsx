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
import { generateRecords } from "@utils/generateRecords";
import { useState } from "react";

function PrivateRoute({ isLogged, children }) {
  return isLogged ? children : <Navigate to="/auth" />;
}

function App() {
  const [isLogged, setIsLogged] = useState(false);
  const [username, setUsername] = useState("Admin");
  const [data, setData] = useState(generateRecords(30, "Admin"));
  return (
    <Router>
      {isLogged && (
        <SideBar
          username={username}
          isLogged={isLogged}
          setIsLogged={setIsLogged}
        />
      )}
      <main
        style={{
          marginLeft: isLogged ? "290px" : "0px",
          padding: isLogged ? "20px" : "0px",
        }}
      >
        <Routes>
          {pages.map((Page) => {
            return (
              <Route
                path={Page.path}
                element={
                  <PrivateRoute isLogged={isLogged}>
                    <Page.content
                      username={username}
                      data={data}
                      setData={setData}
                    />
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
