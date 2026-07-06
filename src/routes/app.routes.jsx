import { createBrowserRouter, Navigate } from "react-router-dom";
import AuthLayouts from "../layouts/authLayouts";
import Login from "../pages/auth/Login";
import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/dashboard/Dashboard";
import User from "../pages/users/User";
import ManageUser from "../pages/manage-user/ManageUser";
import Activity from "../pages/activity/Activity";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <AuthLayouts />,
        children: [
            {
                index: true,
                element: <Login />,
            },
        ],
    },
    {
        path: "/admin",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Navigate to="/admin/dashboard" />,
            },
            {
                path: "dashboard",
                element: <Dashboard />,
            },
            {
                path: "user",
                element: <User />,
            },
            {
                path: "manage-user",
                element: <ManageUser />,
            },
            {
                path: "activity",
                element: <Activity />
            }
        ],
    },
]);