import { NavLink } from "react-router-dom";
import ExitIcon from "@assets/ExitIcon";
// import { roles } from "@config/roles";
import pages from "@config/pages";
import AuthService from "@services/authService";
import { useUserStore } from "@store/store";
import "./SideBar.css";

function SideBar({ isLogged, setIsLogged }) {
  const authUser = useUserStore((state) => state.authUser);

  async function logOut() {
    const res = await AuthService.logOutUser();
    console.log(res);

    if (res) {
      setIsLogged(!isLogged);
    }
  }

  return (
    <nav className="sideBarConatiner">
      <h2>Time Booking</h2>
      <p>Welcome {authUser.username}</p>
      <span onClick={logOut}>
        <ExitIcon className={"exitIcon"} size={25} />
      </span>

      <ul>
        {pages.map((page, index) => {
          if (page.permission === "Admin" && authUser.role !== "Admin") {
            return null;
          }

          return (
            <li key={index}>
              <NavLink
                to={page.path}
                className={({ isActive }) =>
                  isActive ? "activeLink" : undefined
                }
              >
                {page.title}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default SideBar;
