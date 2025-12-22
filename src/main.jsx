import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from "react-router/dom";
import router from './router/router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import AuthProvider from './context/AuthProvider';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <AuthProvider>
        <QueryClientProvider client={new QueryClient}>
          <RouterProvider router={router}></RouterProvider>
        </QueryClientProvider>
      </AuthProvider>
      <div>
        <Toaster ></Toaster>
      </div>
    </div>
  </StrictMode>,
)
