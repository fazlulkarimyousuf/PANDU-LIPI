import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./Layout/Root/Root";
import HomeShare from "./Share/HomeShare";
import Login from "./Pages/Login/Login";
import IslamicLittaresi from "./Pages/IslamicLittaresi/IslamicLittaresi";
import Fiqah from "./Pages/fiqah/Fiqah";
import AlHadis from "./Pages/alHadis/alHadis";
import alQuarn from "./Pages/alQuarn/alQuarn";
import AuthorsCard from "./Pages/Authors/AuthorsCard";
import BookCard from "./Pages/BookCard/BookCard";
import BuyNow from "./Pages/BuyNow/BuyNow";
import Testimonial from "./Pages/Testimonial/Testimonial";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: HomeShare,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "bookCard",
        Component: BookCard,
      },
      {
        path: "authors",
        Component: AuthorsCard,
      },
      {
        path: "alHadis",
        Component: AlHadis,
      },
      {
        path: "alQuarn",
        Component: alQuarn,
      },
      {
        path: "IslamicLittaresi",
        Component: IslamicLittaresi,
      },
      {
        path: "fiqah",
        Component: Fiqah,
      },
      { path: "BuyNow",
        Component: BuyNow,},
      {
        path: "testimonial",
        Component: Testimonial,
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
