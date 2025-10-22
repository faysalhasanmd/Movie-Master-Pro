import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Home/Home";
import Footer from "../Footer/Footer";
import CardSection from "../Home/CardSection";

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
        element: <CardSection></CardSection>,
        loader: () => fetch("/data.json").then((res) => res.json()),
      },
    ],
  },
]);
