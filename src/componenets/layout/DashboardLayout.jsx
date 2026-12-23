import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

function DashboardLayout() {
  return (
    <div className='min-h-screen md:bg-slate-100'>
        <Sidebar/>
        <div className='md:ml-64 min-h-screen'> 
          <Navbar/>
        
        <main className='w-full p-4 md:p-6'>
            <Outlet/>
        </main>
        </div>
    </div>
  )
}

export default DashboardLayout
