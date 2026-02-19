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

import { useLoadStore } from "@store/uiStore";

// it is feather improvement - use Typescript ( according to AI 60-70% React apps using TypeScript now and TypeScript is now the default choice for new projects)

/* now Login form is shown even when user is logged when we refresh app 
  we can make small changes to prevent it: 

  ...
  const [isAuthChecked, setIsAuthChecked] = useState(false);

  useEffect(() => {
    const checkIsAuth = async () => {
      if (localStorage.getItem("accessToken")) {
        const isSuccess = await AuthService.checkAuth();
        if (isSuccess) {
          setIsLogged(true);
        }
        setIsAuthChecked(true);
      } else {
        setIsAuthChecked(true);
      }
    };

    if (!isAuthChecked) {
      checkIsAuth();
    }
  }, [isAuthChecked]);

  ...


 if (!isAuthChecked) {
    return null;
  } 
    ...

*/

function PrivateRoute({ isLogged, children }) {
  return isLogged ? children : <Navigate to="/auth" />;
}

function App() {
  const isLoading = useLoadStore((state) => state.isLoading);

  const [isLogged, setIsLogged] = useState(false);
  const [isAuthChecked, setIsAuthChecked] = useState(false);

  useEffect(() => {
    const checkIsAuth = async () => {
      if (localStorage.getItem("accessToken")) {
        const isSuccess = await AuthService.checkAuth();
        if (isSuccess) {
          setIsLogged(true);
        }
        setIsAuthChecked(true);
      } else {
        setIsAuthChecked(true);
      }
    };

    if (!isAuthChecked) {
      checkIsAuth();
    }
  }, [isAuthChecked]);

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

    if (res) {
      setIsLogged(!isLogged);
    }
  }

  if (!isAuthChecked) {
    return null;
  }

  //It is better to use  inline style only for the dynamic part - in this case main has static styles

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
