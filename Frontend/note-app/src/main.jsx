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
import ChangePasswordPage from "./Pages/ChangePasswordPage.jsx";
import UserDetail from "./Pages/UserDetail.jsx";
import ForgotPasswordPage from "./Pages/ForgotPasswordPage.jsx";
import VerifyCodePage from "./Pages/VerifyCodePage.jsx";
import ResetPasswordPage from "./Pages/ResetPasswordPage.jsx";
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
      {
        path: "/change-password",
        element: (
          <Protected authentication={true}>
            <ChangePasswordPage/>
          </Protected>
        ),
      },
      {
        path: "/profile-details",
        element: (
          <Protected authentication={true}>
            <UserDetail/>
          </Protected>
        ),
      },
       {
        path: "/forgot-password",
        element: (
          <Protected authentication={false}>
            <ForgotPasswordPage/>
          </Protected>
        ),
      },
       {
        path: "/verify-code",
        element: (
          <Protected authentication={false}>
            <VerifyCodePage/>
          </Protected>
        ),
      },
      {
        path: "/reset-password",
        element: (
          <Protected authentication={false}>
            <ResetPasswordPage/>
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
