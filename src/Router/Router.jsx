import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import Mahsolat from "../Pages/Mahsolat/Mahsolat";
import Sefaresh from "../Pages/Sefaresh/Sefaresh";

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
]);

export default router;
