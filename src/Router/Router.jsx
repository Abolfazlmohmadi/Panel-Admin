import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import Mahsolat from "../Pages/Mahsolat/Mahsolat";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/admin/products",
    element: <Mahsolat />,
  },
  {
    path: "/admin/products",
    element: <h1>محصولات</h1>,
  },
]);

export default router;
