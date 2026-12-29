import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import Mahsolat from "../Pages/Mahsolat/Mahsolat";
import Sefaresh from "../Pages/Sefaresh/Sefaresh";
import Users from "../Pages/Users/user";
import Settings from "../Pages/settings/settings";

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
    path: "/admin/orders",
    element: <Sefaresh />,
  },
  {
    path: "/admin/users",
    element: <Users />,
  },
  {
    path: "/admin/settings",
    element: <Settings />,
  },
]);

export default router;
