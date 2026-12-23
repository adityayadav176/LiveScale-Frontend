import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom';

function DashboardLayout() {
  return (
    <div className='min-h-screen bg-slate-300'>
        <Navbar/>
        <main className='w-full'>
            <Outlet/>
        </main>
    </div>
  )
}

export default DashboardLayout
