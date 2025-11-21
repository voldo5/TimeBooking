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
import { users as initialUsers } from "@config/users";
import { generateRecords } from "@utils/generateRecords";
import { useState } from "react";

function PrivateRoute({ isLogged, children }) {
  return isLogged ? children : <Navigate to="/auth" />;
}

function App() {
  const [isLogged, setIsLogged] = useState(false);
  const [user, setUser] = useState(initialUsers[0]);
  const [users, setUsers] = useState(initialUsers);
  const [data, setData] = useState(generateRecords(50, user.username));
  return (
    <Router>
      {isLogged && (
        <SideBar user={user} isLogged={isLogged} setIsLogged={setIsLogged} />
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
                      user={user}
                      data={data}
                      setData={setData}
                      users={users}
                      setUsers={setUsers}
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
                setUser={setUser}
                users={users}
              />
            }
          />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
