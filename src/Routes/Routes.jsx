import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root/Root';
import Home from '../Pages/Root/Home/Home';
import Errorpage from '../Pages/Root/Errorpage/Errorpage';
import PlantDetails from '../Pages/PlantDetails/PlantDetails';
import Plants from '../Pages/Plants/Plants';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Errorpage />,
    children: [
      {
        index: true, // Fixed: Removed the path: "/" attribute here as index covers it
        loader: async () => {
          // Fixed: Added leading slashes so deep URLs can resolve the public asset path
          const plants = await fetch('/data.json').then(res => res.json());
          const plantCare = await fetch('/plantCareData.json').then(res => res.json());

          return { plants, plantCare };
        },
        Component: Home,
      },

      {
        path: "plant-details/:plantId",
        loader: () => fetch('/data.json'), // Fixed: Added leading slash
        Component: PlantDetails,
      },

      {
        path: "plants",
        loader: () => fetch('/data.json'), // Fixed: Added leading slash
        Component: Plants,
      }
    ]
  }
]);