import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout/RootLayout";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Home from "../pages/Home/Home";
import DashboardLayout from "../layouts/DashboardLayout/DashboardLayout";
import AdminHome from "../pages/Dashboard/Admin/AdminHome";
import ClubManagerHome from "../pages/Dashboard/clubManager/ClubManagerHome";
import MemberHome from "../pages/Dashboard/Member/MemberHome";
import ClubManagerLayout from "../layouts/clubManagerLayout/ClubManagerLayout";
import MyClubs from "../pages/Dashboard/clubManager/MyClubs";
import CreateClub from "../pages/Dashboard/clubManager/CreateClub";

const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout, 
        children: [
            {
                index: true, 
                element: <Home />
            }, 
            {
                path: '/login', 
                Component: Login, 
            }, 
            {
                path: "/register", 
                Component: Register
            }
        ]
    }, 
    {
        path: '/dashboard', 
        Component: DashboardLayout, 
        children : [
            {
                path: "admin", 
                Component: AdminHome, 
            }, 
            {
                path: "manager", 
                Component: ClubManagerLayout, 
                children: [
                    {
                        index: true, 
                        Component: ClubManagerHome
                    }, 
                    {
                        path: 'my-clubs', 
                        Component : MyClubs
                    }, 
                    {
                        path: "create-club", 
                        Component: CreateClub
                    }
                ]
            },
            {
                path: "member",
                Component: MemberHome
            }
        ]
    },
]);

export default router