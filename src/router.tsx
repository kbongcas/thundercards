import { createBrowserRouter } from "react-router";
import App from "./App";

export const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/login", element: <App /> },
  { path: "/signup", element: <App /> },
  { path: "/dashboard", element: <App /> },
]);
