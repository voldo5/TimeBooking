import MainPage from "@/pages/MainPage/MainPage";
import DatePage from "@/pages/DatePage/DatePage";

const pages = [
  {
    content: <MainPage />,
    path: "/",
    title: "Main",
  },
  {
    content: <DatePage />,
    path: "/date",
    title: "Date Range",
  },
];

export default pages;
