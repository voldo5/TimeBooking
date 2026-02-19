import MainPage from "@/pages/MainPage/MainPage";
import DatePage from "@/pages/DatePage/DatePage";
import UsersPage from "@/pages/UsersPage/UsersPage";
import ProjectsTasks from "@/pages/ProjectsTasksPage/ProjectsTasksPage";

//KD: because it is array of simple objects - the name of file should be pages.js
const pages = [
  {
    content: MainPage,
    path: "/",
    title: "Main",
    permission: "User",
  },
  {
    content: DatePage,
    path: "/date",
    title: "Date Range",
    permission: "User",
  },
  {
    content: UsersPage,
    path: "/users",
    title: "Users",
    permission: "ProjectAdmin",
  },
  {
    content: ProjectsTasks,
    path: "/projects-tasks",
    title: "Projects",
    //  title: "Projects/Tasks",
    permission: "Admin",
  },
];

export default pages;
