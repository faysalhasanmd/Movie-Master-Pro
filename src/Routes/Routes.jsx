import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Home/Home";
import Footer from "../Footer/Footer";
import CardSection from "../Home/CardSection";
import PopularCard from "../Home/PopularCard";
import MyProfile from "../MyProfile/MyProfile";
import Login from "../../Authentication/Login";
import Register from "../../Authentication/Register";
import AuthRoot from "../Root/AuthRoot";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        index: true,
        element: <Home></Home>,
        loader: () => fetch("/data.json"),
      },
      {
        path: "/footer",
        element: <Footer></Footer>,
      },
      {
        path: "/card-section/:id",
        loader: () => fetch("/data.json").then((res) => res.json()),
        element: <CardSection></CardSection>,
      },
      {
        path: "/popular-card",
        element: <PopularCard></PopularCard>,
        loader: () => fetch("/data.json").then((res) => res.json()),
      },
      {
        path: "/my-profile",
        element: <MyProfile></MyProfile>,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthRoot></AuthRoot>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ],
  },
]);
