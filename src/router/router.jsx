import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout/RootLayout";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout, 
        children: [
            {
                index: true, 
                element: <div>Hello from Home Page</div>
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