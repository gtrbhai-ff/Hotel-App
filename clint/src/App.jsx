import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from "react-router-dom"
import Home from './Pages/Home'
import Footer from './components/Footer'
import Allrooms from './Pages/Allrooms'
import Roomdetails from './Pages/Roomdetails'
import Mybookings from './Pages/Mybookings'
import Hotelregistration from './components/Hotelregistration'
import Layout from './Pages/HotelOwner/Layout'
import Dashboard from './Pages/HotelOwner/Dashboard'
import Addroom from './Pages/HotelOwner/Addroom'
import Listroom from './Pages/HotelOwner/Listroom'

function App() {

  const isOwnerPath = useLocation().pathname.includes("owner")

  return (
    <div>
      {!isOwnerPath && <Navbar />}
      {false && <Hotelregistration />}
      <div className='min-h-[70vh]'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/rooms' element={<Allrooms />} />
          <Route path='/rooms/:id' element={<Roomdetails />} />
          <Route path='/my-bookings' element={<Mybookings />} />

          <Route path='/owner' element={<Layout />}>

            <Route path='/owner' element={<Dashboard />} />
            <Route path='add-room' element={<Addroom />} />
            <Route path='list-room' element={<Listroom />} />

          </Route>
          
        </Routes>
        <Footer />
      </div>
    </div>
  )
}

export default App