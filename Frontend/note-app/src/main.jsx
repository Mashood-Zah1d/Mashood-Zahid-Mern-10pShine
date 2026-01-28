import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import store from "./Store/Store.js";
import { Protected } from "./Components/index.js";

// Pages
import Homepage from "./Pages/Homepage.jsx";
import Login from "./Pages/Login.jsx";
import Signup from "./Pages/Signup.jsx";
import AllNote from "./Pages/AllNote.jsx";
import AddNote from "./Pages/AddNote.jsx";
import EditNote from "./Pages/EditNote.jsx";
import NoteDetail from "./Pages/NoteDetail.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      // Public Routes
      { path: "/", element: <Homepage /> },
      {
        path: "/login",
        element: (
          <Protected authentication={false}>
            <Login />
          </Protected>
        ),
      },
      {
        path: "/signup",
        element: (
          <Protected authentication={false}>
            <Signup />
          </Protected>
        ),
      },

      // Protected Routes
      {
        path: "/all-posts",
        element: (
          <Protected authentication={true}>
            <AllNote />
          </Protected>
        ),
      },
      {
        path: "/add-post",
        element: (
          <Protected authentication={true}>
            <AddNote />
          </Protected>
        ),
      },
      {
        path: "/noteDetail/:id",
        element: (
          <Protected authentication={true}>
            <NoteDetail/>
          </Protected>
        ),
      },
      {
        path: "/edit-note/:id",
        element: (
          <Protected authentication={true}>
            <EditNote />
          </Protected>
        ),
      },
    ],
  },
]);

// Render App
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);
