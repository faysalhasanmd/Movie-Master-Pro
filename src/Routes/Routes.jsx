import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Home/Home";
import Footer from "../Footer/Footer";
import MyProfile from "../MyProfile/MyProfile";
import Login from "../../Authentication/Login";
import Register from "../../Authentication/Register";
import AuthRoot from "../Root/AuthRoot";
import ViewDetails from "../Home/ViewDetails";
import PrivateRoute from "../PrivateRoute/PrivateRoute";
import Error from "../Error/Error";
import MyCollection from "../MyCollection/MyCollection";
import AllMovie from "../AllMovie/AllMovie";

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
        path: "myCollection",
        element: <MyCollection></MyCollection>,
      },
      {
        path: "allMovie",
        element: <AllMovie></AllMovie>,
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

  {
    path: "/view-details/:toyId",
    element: (
      <PrivateRoute>
        <ViewDetails />
      </PrivateRoute>
    ),
  },

  {
    path: "/my-profile",
    element: (
      <PrivateRoute>
        <MyProfile></MyProfile>
      </PrivateRoute>
    ),
  },

  {
    path: "*",
    element: <Error></Error>,
  },
]);
