
import { createBrowserRouter } from "react-router-dom";

import Dashboard from "../../features/dashboard/pages/dashboard";
import Products from "../../features/products/pages/products";
import Orders from "../../features/orders/pages/orders";
import Customers from "../../features/customers/pages/customers";
import Settings from "../../features/settings/pages/settings";
import LoginPage from "../../features/auth/pages/login";
import NotFoundPage from "../../features/Not Found/notfound";

import DashboardLayout from "../../layouts/DashboardLayout";
import ProtectedRoute from "../../core/routes/ProtectedRoute";
import AddProduct from "../../features/products/pages/add-products";
import EditProduct from "../../features/products/pages/edit-product";

const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <DashboardLayout />,
        children: [
          {
            path: "/dashboard",
            element: <Dashboard />,
          },
          {
            path: "/products",
            element: <Products />,
          },
          {
            path: "/products/new",
            element: <AddProduct />,
          },
          {
            path:"/product/:id",
            element:<EditProduct/>
          }
          ,
          {
            path: "/orders",
            element: <Orders />,
          },
          {
            path: "/customers",
            element: <Customers />,
          },
          {
            path: "/settings",
            element: <Settings />,
          },
        ],
      },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

export default router;
