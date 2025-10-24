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
import ViewDetails from "../Home/ViewDetails";
import TryNowForm from "../Home/TryNow";
import TryNow from "../Home/TryNow";
import Loading from "../../Loading/Loading";
import PrivateRoute from "../PrivateRoute/PrivateRoute";
import MyOrders from "../MyOrder/MyOrder";
import Error from "../Error/Error";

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
        path: "/card-section",
        loader: () => fetch("/data.json").then((res) => res.json()),
        element: <CardSection></CardSection>,
      },
      {
        path: "/popular-card",
        element: <PopularCard></PopularCard>,
        loader: () => fetch("/data.json").then((res) => res.json()),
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
    path: "/my-orders",
    element: (
      <PrivateRoute>
        <MyOrders />
      </PrivateRoute>
    ),
  },
  {
    path: "/try-now",
    element: <TryNow></TryNow>,
  },
  {
    path: "/Loading",
    element: <Loading></Loading>,
  },
  {
    path: "*",
    element: <Error></Error>,
  },
]);
