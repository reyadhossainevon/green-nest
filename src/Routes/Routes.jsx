import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root/Root';
import Home from '../Pages/Root/Home/Home';
import Errorpage from '../Pages/Root/Errorpage/Errorpage';
import PlantDetails from '../Pages/PlantDetails/PlantDetails';
import Plants from '../Pages/Plants/Plants';
import AuthLayout from '../Pages/Auth/AuthLayout';
import Login from '../Pages/Auth/Login';
import Register from '../Pages/Auth/Register';
import Profile from '../Pages/Profile/Profile';
import PrivateRoute from './PrivateRoute';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Errorpage />,
    children: [
      {
        index: true,
        loader: async () => {
          const plants = await fetch('/data.json').then(res => res.json());
          const plantCare = await fetch('/plantCareData.json').then(res => res.json());
          return { plants, plantCare };
        },
        Component: Home,
      },
      {
        path: "plant-details/:plantId",
        loader: () => fetch('/data.json'),
        element: <PrivateRoute><PlantDetails /></PrivateRoute>
      },
      {
        path: "plants",
        loader: () => fetch('/data.json'),
        element: <PrivateRoute><Plants /></PrivateRoute>
      },
      {
        path: "profile",
        element: <PrivateRoute><Profile /></PrivateRoute>
      }
    ]
  },

  {
    path: "/auth",
    Component: AuthLayout,
    errorElement: <Errorpage />,
    children: [
      {
        path: "login",
        Component: Login
      },
      {
        path: "register",
        Component: Register
      }
    ]
  }
]);