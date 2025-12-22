import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout/RootLayout";

const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout, 
        children: [
            {
                index: true, 
                element: <div>Hello from Home Page</div>
            }
        ]
    },
]);

export default router