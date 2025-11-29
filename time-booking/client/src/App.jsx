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
// import { users as initialUsers } from "@config/users";
// import { generateRecords } from "@utils/generateRecords";
import { useState, useEffect } from "react";

function PrivateRoute({ isLogged, children }) {
  return isLogged ? children : <Navigate to="/auth" />;
}

const BaseUrl = "http://localhost:5000/server";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [isLogged, setIsLogged] = useState(false);
  const [user, setUser] = useState();
  const [users, setUsers] = useState();
  // const [data, setData] = useState(generateRecords(50, "Admin"));
  const [data, setData] = useState();

  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`${BaseUrl}/users`, { 
          method: "GET",
        });
        const users = await response.json();

        setUsers(users);
        setUser(users[0]);
        setIsLoading(false);
      } catch (e) {
        console.log({ message: e.message });
      }
    }; 

    fetchUsers();
  }, [users?.length]);

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const response = await fetch(`${BaseUrl}/records`, {
          method: "GET",
        });
        const records = await response.json();

        setData(records);
      } catch (e) {
        console.log({ message: e.message });
      }
    };

    fetchRecords();
  }, [data?.length]);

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
              />
            }
          />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
