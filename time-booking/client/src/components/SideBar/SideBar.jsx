import { useState } from "react";
import { NavLink } from "react-router-dom";
import pages from "@config/pages";
import UserService from "@services/userService";
import { useUserStore } from "@/store/dataStore";
import { useUIStore } from "@/store/uiStore";
import { getAuthUserConfig } from "@config/formConfigs";
import BurgerIcon from "@/assets/BurgerIcon";
import SettingsIcon from "@/assets/SettingsIcon";
import RecordForm from "@components/RecordForm/RecordForm";
import "./SideBar.css";

//KD: it is better to use css modules instead of css files because 
/* According to AI:
CSS Modules are better for:
-medium/large apps
-teams
-long-term maintainability
-avoiding CSS conflicts
-clean architecture

✔ Plain CSS is fine for:
-very small apps
-quick prototypes
-beginners learning basics

But once your app grows, global CSS becomes a liability.
*/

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
  const [creatorOpen, setCreatorOpen] = useState(false);
  const authUser = useUserStore((state) => state.authUser);
  const sidebarOpen = useUIStore((state) => state.sidebarOpen);
  const setSidebarStatus = useUIStore((state) => state.setSidebarStatus);
  const toggleSidebarStatus = useUIStore((state) => state.toggleSidebarStatus);

  const userFormConfig = getAuthUserConfig();

  async function updateRecord(updatedRecord, setError) {
    await UserService.editProfile(updatedRecord, setError);
  }

  //KD: It is hard to notice burgerButton - may be it should be in other place ?

  return (
    <>
      <div
        className={`sidebarOverlay ${sidebarOpen ? "visible" : ""}`}
        onClick={() => setSidebarStatus(false)}
      />

      <nav className={`sideBarConatiner ${sidebarOpen ? "open" : ""}`}>
        <div className="headerTitleSection">
          <h2>Time Booking</h2>
          <button onClick={() => setCreatorOpen(true)}>
            <SettingsIcon className="settingsIcon" size={25} />
          </button>
        </div>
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

      {creatorOpen && (
        <RecordForm
          user={authUser}
          setIsOpen={setCreatorOpen}
          initialData={authUser}
          onClose={() => setCreatorOpen(false)}
          onUpdate={updateRecord}
          config={userFormConfig}
        />
      )}
    </>
  );
}

export default SideBar;
