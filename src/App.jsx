// import React from "react";
// import CometLanding from "./components/CometLanding";

// function App() {
//   return <CometLanding />;
// }

// export default App;

import { createBrowserRouter, RouterProvider } from "react-router-dom";


import CometLanding from "./components/CometLanding";
import Layout from "./components/layout/Layout";
import Contact from "./Page/Contact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
      { path: "/contact", element: <Contact/> },
      { path: "/", element: <CometLanding /> } 
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
