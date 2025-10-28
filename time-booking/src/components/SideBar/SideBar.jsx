import { NavLink } from "react-router-dom";
import "./SideBar.css";

function SideBar({ username }) {
  return (
    <nav>
      <h2>Time Booking</h2>
      <p>Welcome {username}</p>
      <ul>
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "activeLink" : undefined)}
          >
            Main
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/date"
            className={({ isActive }) => (isActive ? "activeLink" : undefined)}
          >
            Date Range
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default SideBar;
