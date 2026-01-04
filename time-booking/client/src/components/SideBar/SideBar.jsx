import { NavLink } from "react-router-dom";
import pages from "@config/pages";
import { useUserStore, useUIStore } from "@store/store";
import BurgerIcon from "@/assets/BurgerIcon";
// import CloseButton from "@components/CloseButton/CloseButton";
import "./SideBar.css";

function SideBar() {
  const authUser = useUserStore((state) => state.authUser);
  const sidebarOpen = useUIStore((state) => state.sidebarOpen);
  const setSidebarStatus = useUIStore((state) => state.setSidebarStatus);
  const toggleSidebarStatus = useUIStore((state)=>state.toggleSidebarStatus)

  return (
    <>
      <div
        className={`sidebarOverlay ${sidebarOpen ? "visible" : ""}`}
        onClick={() => setSidebarStatus(false)}
      />

      <nav className={`sideBarConatiner ${sidebarOpen ? "open" : ""}`}>
        <h2>Time Booking</h2>

        <button
          className="burgerButton"
          onClick={() => {
            toggleSidebarStatus();
          }}
        >
          <BurgerIcon />
        </button>

        <p>Welcome {authUser.username}</p>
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
    </>
  );
}

export default SideBar;
