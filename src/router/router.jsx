import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout/RootLayout";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Home from "../pages/Home/Home";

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
]);

export default router