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
// import HeroSection from "../HeroSection/HeroSection";
import MovieDetails from "../MovieDetails/MovieDetails";
import UpdateMovie from "./UpdateMovie/UpdateMovie";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        index: true,
        element: <Home></Home>,
        loader: () => fetch("http://localhost:3000/movies"),
      },
      {
        path: "/footer",
        element: <Footer></Footer>,
      },
      {
        path: "myCollection",
        element: (
          <PrivateRoute>
            <MyCollection></MyCollection>
          </PrivateRoute>
        ),
      },
      {
        path: "/update-movie/:id",
        element: (
          <PrivateRoute>
            <UpdateMovie></UpdateMovie>
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(`http://localhost:3000/movies/${params.id}`),
      },
      {
        path: "allMovie",
        loader: () => fetch("http://localhost:3000/movies"),
        element: <AllMovie></AllMovie>,
      },
    ],
  },
  // {
  //   path: "/heroSection",
  //   loader: () => fetch("http://localhost:3000/movies"),
  //   element: <HeroSection></HeroSection>,
  // },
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
    path: "/movies/:id",
    element: (
      <PrivateRoute>
        <MovieDetails></MovieDetails>
      </PrivateRoute>
    ),
    loader: async ({ params }) => {
      const res = await fetch(`http://localhost:3000/movies/${params.id}`);
      return res.json();
    },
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
