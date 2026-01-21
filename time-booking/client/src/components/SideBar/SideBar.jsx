import { NavLink } from "react-router-dom";
import pages from "@config/pages";
import { useUserStore, useUIStore } from "@store/store";
import BurgerIcon from "@/assets/BurgerIcon";
import "./SideBar.css";

function hasPageAccess(pagePermission, authUserRole) {
  if (authUserRole === "Admin") {
    return true;
  }

  if (
    pagePermission === "ProjectAdmin" &&
    (authUserRole === "ProjectAdmin" || authUserRole === "ProjectAdminDeputy")
  ) {
    return true;
  }

  if (pagePermission === "User") {
    return true;
  }

  return false;
}

function SideBar() {
  const authUser = useUserStore((state) => state.authUser);
  const sidebarOpen = useUIStore((state) => state.sidebarOpen);
  const setSidebarStatus = useUIStore((state) => state.setSidebarStatus);
  const toggleSidebarStatus = useUIStore((state) => state.toggleSidebarStatus);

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
          {pages
            .filter((page) => hasPageAccess(page.permission, authUser.role))
            .map((page) => (
              <li key={page.path}>
                <NavLink
                  to={page.path}
                  className={({ isActive }) =>
                    isActive ? "activeLink" : undefined
                  }
                >
                  {page.title}
                </NavLink>
              </li>
            ))}
        </ul>
      </nav>
    </>
  );
}

export default SideBar;
