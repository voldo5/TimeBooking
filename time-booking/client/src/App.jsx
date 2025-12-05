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

import { useLoadStore } from "@store/store";

function PrivateRoute({ isLogged, children }) {
  return isLogged ? children : <Navigate to="/auth" />;
}

function App() {
  const isLoading = useLoadStore((state) => state.isLoading);
  // const setLoading = useLoadStore((state) => state.setLoading);

  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    const checkIsAuth = async () => {
      if (localStorage.getItem("accessToken")) {
        const res = await AuthService.checkAuth();
        if (res?.success) {
          setIsLogged(true);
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
      await UserService.getUsers();
    };

    fetchData();
  }, [isLogged]);

  useEffect(() => {
    if (!isLogged) {
      return;
    }
    const fetchData = async () => {
      await RecordService.getRecords();
    };

    fetchData();
  }, [isLogged]);

  return (
    <Router>
      {isLogged && <SideBar isLogged={isLogged} setIsLogged={setIsLogged} />}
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
                key={Page.path}
                path={Page.path}
                element={
                  <PrivateRoute isLogged={isLogged}>
                    <Page.content isLoading={isLoading} />
                  </PrivateRoute>
                }
              />
            );
          })}
          <Route
            path="/auth"
            element={<AuthPage isLogged={isLogged} setIsLogged={setIsLogged} />}
          />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
