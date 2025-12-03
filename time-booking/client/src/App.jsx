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
import RecordService from "@services/recordService";
import UserService from "@services/userService";
import AuthService from "@services/authService";

function PrivateRoute({ isLogged, children }) {
  return isLogged ? children : <Navigate to="/auth" />;
}

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [isLogged, setIsLogged] = useState(false);
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  // const [data, setData] = useState(generateRecords(50, "Admin"));
  const [data, setData] = useState([]);

  useEffect(() => {
    const checkIsAuth = async () => {
      if (localStorage.getItem("accessToken")) {
        const res = await AuthService.checkAuth();
        if (res?.success) {
          setIsLogged(true);
          if (res.data?.username) {
            setUser({
              username: res.data.username,
              role: res.data.role,
              id: res.data.id,
            });
          }
        }
      }
    };

    checkIsAuth();
  }, []);

  useEffect(() => {
    if (!isLogged) {
      return;
    }
    const fetchData = async () => {
      const users = await UserService.getUsers();

      if (users?.message) {
        return;
      }
      setUsers(users);
    };

    fetchData();
  }, [users?.length, isLogged]);

  useEffect(() => {
    if (!isLogged) {
      return;
    }
    const fetchData = async () => {
      const records = await RecordService.getRecords();
      if (records?.message) {
        return;
      }
      setData(records);
    };

    fetchData();
  }, [data?.length, isLogged]);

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
