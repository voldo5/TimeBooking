import MainPage from "@/pages/MainPage/MainPage";
import DatePage from "@/pages/DatePage/DatePage";
import UsersPage from "@/pages/UsersPage/UsersPage";
// import { roles } from "@config/roles";

const pages = [
  {
    content: MainPage,
    path: "/",
    title: "Main",
    // permission: roles.user,
    permission: "User",
  },
  {
    content: DatePage,
    path: "/date",
    title: "Date Range",
    // permission: roles.user,
    permission: "User",
  },
  {
    content: UsersPage,
    path: "/users",
    title: "Users",
    // permission: roles.admin,
    permission: "Admin",
  },
];

export default pages;
