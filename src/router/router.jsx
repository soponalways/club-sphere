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
import MyClubsMember from "../pages/Dashboard/Member/MyClubs";
import CreateClub from "../pages/Dashboard/clubManager/CreateClub";
import EditClub from "../pages/Dashboard/clubManager/EditClub";
import EventManagement from "../pages/Dashboard/clubManager/EventManagement";
import CreateEvent from "../pages/Dashboard/clubManager/CreateEvent";
import PrivateRoute from "../routes/PrivateRoute";
import ClubManagerRoute from "../routes/ClubManagerRoute";
import Forbidden from "../pages/forbidden/Forbidden";
import NotFoundPage from "../pages/forbidden/NotFoundPage";
import Clubs from "../pages/RootPages/Clubs/Clubs";
import ClubDetails from "../pages/RootPages/Clubs/ClubDetails";
import Events from "../pages/RootPages/Event/Events";
import EventDetails from "../pages/RootPages/Event/EventDetails";
import AdminLayout from "../layouts/adminLayout/AdminLayout";
import AdminRoute from "../routes/AdminRoute";
import ManageUsers from "../pages/Dashboard/Admin/ManageUsers";
import ClubManagement from "../pages/Dashboard/Admin/ClubManagement";
// import ClubJoin from "../pages/othersPage/clubs/ClubJoin";
import JoinClub from "../pages/othersPage/clubs/JoinClub";
import MemberRoute from "../routes/MemberRoute";
import MemberLayout from "../layouts/memberLayout/MemberLayout";
import MemberPayments from "../pages/Dashboard/Member/MemberPayments";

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
            },
            {
                path: '/clubs',
                Component: Clubs
            },
            {
                path: '/clubs/:id',
                Component: ClubDetails
            },
            {
                path: '/events',
                Component: Events
            },
            {
                path: '/events/:id',
                Component: EventDetails
            },
            {
                path: 'clubs/join/:clubId',
                element: <PrivateRoute>
                    <JoinClub />
                </PrivateRoute>
            }
        ]
    },
    {
        path: '/forbidden',
        Component: Forbidden
    },
    {
        path: '/*',
        Component: NotFoundPage
    },
    {
        path: '/dashboard',
        element: <PrivateRoute>
            <DashboardLayout />
        </PrivateRoute>,
        children: [
            {
                path: "admin",
                element: <AdminRoute>
                    <AdminLayout ></AdminLayout>
                </AdminRoute>,
                children: [
                    {
                        index: true,
                        Component: AdminHome,
                    },
                    {
                        path: "manage-users",
                        Component: ManageUsers
                    },
                    {
                        path: "manage-clubs",
                        Component: ClubManagement
                    }
                ]
            },
            {
                path: "manager",
                element: <ClubManagerRoute>
                    <ClubManagerLayout />
                </ClubManagerRoute>,
                children: [
                    {
                        index: true,
                        Component: ClubManagerHome
                    },
                    {
                        path: 'my-clubs',
                        Component: MyClubs
                    },
                    {
                        path: "create-club",
                        Component: CreateClub
                    },
                    {
                        path: "edit-club/:id",
                        Component: EditClub
                    },
                    {
                        path: "events",
                        Component: EventManagement
                    },
                    {
                        path: "create-event",
                        Component: CreateEvent
                    }
                ]
            },
            {
                path: "member",
                element: <MemberRoute>
                    <MemberLayout />
                </MemberRoute>,
                children: [
                    {
                        index: true,
                        Component: MemberHome
                    },
                    {
                        path: "my-clubs",
                        Component: MyClubsMember
                    },
                    {
                        path: "payment-history",
                        Component: MemberPayments
                    }
                ]
            }
        ]
    },
]);

export default router