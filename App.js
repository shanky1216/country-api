import React from "react";
import { BrowserRouter, createBrowserRouter, RouterProvider } from "react-router-dom";

import RootLayout from "./pages/RootLayout";
import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";
import ErrorPage from "./pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "/:name", element: <DetailPage /> },
    ],
    errorElement:<ErrorPage/>
  },
]);

const App = () => {
  return (
   <RouterProvider router={router}/>
  );
};

export default App;
