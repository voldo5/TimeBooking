import { NavLink } from "react-router-dom";
import ExitIcon from "@assets/ExitIcon";
import { roles } from "@config/roles";
import pages from "@config/pages";
import "./SideBar.css";

function SideBar({ user, isLogged, setIsLogged }) {
  return (
    <nav className="sideBarConatiner">
      <h2>Time Booking</h2>
      <p>Welcome {user.username}</p>
      <span onClick={() => setIsLogged(!isLogged)}>
        <ExitIcon className={"exitIcon"} size={25} />
      </span>
      <ul>
        {pages.map((page, index) => {
          if (page.permission === roles.admin && user.role !== roles.admin) {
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
