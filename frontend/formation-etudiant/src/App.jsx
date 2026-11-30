import React from 'react';
import axios from 'axios';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainNavigation from './components/MainNavigation'; 
import ProtectedRoute from './components/ProtectedRoute'; 
import Presentation from './pages/Presentation';
import AdminDashboard from './pages/AdminDashboard';
import AdminStudents from './pages/AdminStudents';
import FormationDetail from './pages/FormationDetail';    
import Contact from './pages/Contact';   // 

const getAllFormations = async () => {
  try {
    const res = await axios.get("http://localhost:5000/formation");
    return res.data;
  } catch (error) {
    return [];
  }
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainNavigation />,
    errorElement: <h2>Une erreur est survenue lors du chargement de la page.</h2>,
    children: [
      {
        index: true,
        element: <Presentation />,
      },
      {
        path: "/FormationDetail",
        loader: getAllFormations,
        element: (
          <ProtectedRoute>
            <FormationDetail />
          </ProtectedRoute>
        ),
      },
      {
        path: "/contact",
        element: (
          <ProtectedRoute>
            <Contact />
          </ProtectedRoute>
        ),
      },
      {
        path: "/admin/dashboard",
        element: (
          <ProtectedRoute allowedRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "/admin/students",
        element: (
          <ProtectedRoute allowedRole="admin">
            <AdminStudents />
          </ProtectedRoute>
        ),
      },
       {
        path: "/presentation",
        element: (
          <ProtectedRoute>
            <Presentation />
          </ProtectedRoute>
        ),
      },
    
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}