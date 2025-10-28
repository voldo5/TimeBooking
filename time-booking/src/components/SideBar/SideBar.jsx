import { NavLink } from "react-router-dom";
import pages from "@config/pages";
import "./SideBar.css";

function SideBar({ username }) {
  return (
    <nav>
      <h2>Time Booking</h2>
      <p>Welcome {username}</p>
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
