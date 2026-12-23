import React from 'react'
import Navbar from './componenets/layout/Navbar'
import {Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage';
import Subscribers from './pages/Subscribers';
import VideoPage from './pages/VideoPage';
import Libarary from './pages/Libarary';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import DashboardLayout from './componenets/layout/DashboardLayout';
import Profile from './pages/Profile';
import NotificationsModal from './pages/NotificationsModal';
import Sidebar from './componenets/layout/Sidebar';

function App() {
  return (
    <Routes>
      <Route path='/' element={<DashboardLayout/>}>
        <Route index element={<HomePage/>}/>
        <Route path='/a' element={<Sidebar/>}/>
        <Route path='/subscribers' element={<Subscribers/>}/>
        <Route path='/videos' element={<VideoPage/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/library' element={<Libarary/>}/>
        <Route path='/settings' element={<Settings/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Route>
    </Routes>
  )
}

export default App
