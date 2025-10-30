import { NavLink } from "react-router-dom";
import ExitIcon from '@assets/ExitIcon'
import pages from "@config/pages";
import "./SideBar.css";



function SideBar({ username, isLogged, setIsLogged }) {
  return (
    <nav>
      <h2>Time Booking</h2>
      <p>Welcome {username}</p>
      <span onClick={()=> setIsLogged(!isLogged)}>
      <ExitIcon className={"exitIcon"} size={25} />
      </span>
      <ul>
        {pages.map((page, index) => {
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
