import React from 'react';
import Home from '../pages/Home';
import { createBrowserRouter } from 'react-router-dom';
import DailyJackpot from '../pages/DailyJackpot';
import MonthlyJackpot from '../pages/MonthlyJackpot';
import MyHistory from '../pages/MyHistory';

export default createBrowserRouter([
  {
    path: "/",
    element: <Home/>,
  },
  {
    path: "/daily-jackpot",
    element: <DailyJackpot/>,
  },
  {
    path: "/monthly-jackpot",
    element: <MonthlyJackpot/>,
  },
  {
    path: "/my-history",
    element: <MyHistory/>,
  },
  {
    path: "/leaderboard",
    element: <DailyJackpot/>,
  },
]);