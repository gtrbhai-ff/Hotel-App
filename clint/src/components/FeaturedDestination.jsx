import React from 'react'
import { roomsDummyData } from '../assets/assets'
import Hotelcard from './Hotelcard'
import Titles from './Titles'
import { useNavigate } from 'react-router-dom'

function FeaturedDestination() {

    const navigate = useNavigate()

  return (
    <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20'>
        <Titles title="Featured Destination" subTitle="Discover your handpicked 
        selection of expontial properties around the world,offering unparalled luxary and unforgettable experience."/>
      <Hotelcard/>

      <div>
        <button onClick={()=>{navigate("/rooms"); scrollTo(0,0)}} className='my-16 px-4 py-2 text-sm font-medium border border-gray-300
        rounded bg-white hover:bg-gray-50 transition-all cursor-pointer'>View all desinations</button>
      </div>
    </div>
  )
}

export default FeaturedDestination