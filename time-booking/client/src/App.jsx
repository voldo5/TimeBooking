import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import AuthPage from "@/pages/AuthPage/AuthPage";
import SideBar from "@/components/SideBar/SideBar";
import AlertModal from "@/components/AlertModal/AlertModal";
import ConfirmModal from "@/components/ConfirmModal/ConfirmModal";

import pages from "@/config/pages";
import { useState, useEffect } from "react";

import RecordService from "@services/recordService";
import UserService from "@services/userService";
import AuthService from "@services/authService";
import ProjectService from "@services/projectService";
import TaskService from "@services/taskService";
import RoleService from "@services/roleService";

import { useLoadStore } from "@store/store";

function PrivateRoute({ isLogged, children }) {
  return isLogged ? children : <Navigate to="/auth" />;
}

function App() {
  const isLoading = useLoadStore((state) => state.isLoading);

  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    const checkIsAuth = async () => {
      if (localStorage.getItem("accessToken")) {
        const isSuccess = await AuthService.checkAuth();
        if (isSuccess) {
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
      await RecordService.getRecords();
      await ProjectService.getProjects();
      await TaskService.getTasks();
      await RoleService.getRoles();
    };

    fetchData();
  }, [isLogged]);

  async function logOut() {
    const res = await AuthService.logOutUser();
    console.log(res);

    if (res) {
      setIsLogged(!isLogged);
    }
  }

  return (
    <Router>
      <div className="appLayout">
        {isLogged && <SideBar />}
        <main
          style={{
            padding: isLogged ? "20px" : "0px",
            flex: 1,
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
                      <Page.content isLoading={isLoading} logOut={logOut} />
                    </PrivateRoute>
                  }
                />
              );
            })}
            <Route
              path="/auth"
              element={
                <AuthPage isLogged={isLogged} setIsLogged={setIsLogged} />
              }
            />
          </Routes>
          <AlertModal />
          <ConfirmModal />
        </main>
      </div>
    </Router>
  );
}

export default App;
