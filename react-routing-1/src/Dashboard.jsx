import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'


const Dashboard = () => {
  return (
    <div>
           <Navbar/>
      <h1>Dashboard page </h1>
   
      <Outlet />
    </div>
  )
}

export default Dashboard
