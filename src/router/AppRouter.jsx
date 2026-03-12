import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../pages/Home";
import User from "../pages/User";
import Cart from "../pages/Cart";
import AuthLayout from "../Layouts/AuthLayout";
import ProtectedRoute from "../components/ProtectedRoute";
import PublicRoute from "../components/PublicRoute";
import Products from "../pages/Products";
import AllProduct from "../pages/AllProduct";
import ProductDetails from "../pages/ProductDetails";
import Like from "../pages/Like";
import Orders from "../pages/Orders";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <PublicRoute />,
      children: [
        {
          path: "",
          element: <AuthLayout />,
        },
      ],
    },

    {
      path: "/home",
      element: <ProtectedRoute />,
      children: [
        {
          path: "",
          element: <HomeLayout />,
          children: [
            { index: true, element: <Home /> },
            { path: "like",element: <Like />},
            { path: "cart", element: <Cart /> },
            { path: "user", element: <User /> },
            { path: "products", element: <Products /> },
            { path: "allproducts", element: <AllProduct /> },
            { path: "allproducts/:id", element: <ProductDetails /> },
            { path: "orders",element: <Orders />}
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
