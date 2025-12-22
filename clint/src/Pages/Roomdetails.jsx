import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { assets, facilityIcons, roomCommonData, roomsDummyData } from '../assets/assets'
import Starrating from '../components/Starrating'

function Roomdetails() {

    const { id } = useParams()

    const [room, setroom] = useState(null)
    const [mainimage, setmainimage] = useState(null)

    useEffect(() => {
        const room = roomsDummyData.find((room) => room._id === id)
        room && setroom(room)
        room && setmainimage(room.images[0])
    }, [])

    return room && (
        <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32'>

            {/* Room Details */}
            <div className='flex flex-col md:flex-row items-start md:items-center gap-2'>
                <h1 className='text=3xl md:text-4xl'>{room.hotel.name} <span className='font-inter text-sm'>{room.roomType}</span></h1>
                <p className='text-xs font-inter py-1.5 px-3 text-white bg-orange-500 rounded-full'>20 % OFF</p>
            </div>

            {/* Room rating */}
            <div className='flex items-center gap-1 mt-2'>
                <Starrating />
                <p className='ml-2'>200+ reviews</p>
            </div>

            {/* Room Address */}
            <div className='flex items-center gap-1 text-gray-500 mt-2'>
                <img src={assets.locationIcon} alt="" />
                <span>{room.hotel.address}</span>
            </div>

            {/* Room Images */}
            <div className='flex flex-col lg:flex-row mt-6 gap-6'>
                <div className='lg:w-1/2 w-full'>
                    <img src={mainimage} alt="" className='w-full rounded-xl shadow-lg object-cover' />
                </div>
                <div className='grid grid-cols-2 gap-4 lg:w-1/2 w-full'>
                    {
                        room?.images.length > 1 && room.images.map((image, index) => {
                            return (
                                <>
                                    <img onClick={() => setmainimage(image)} src={image} alt="" key={index} className={`
                                    w-full rounded-xl shadow-md object-cover cursor-pointer ${mainimage === image && `outline-3
                                    outline-orange-500`}`} />
                                </>
                            )
                        })
                    }
                </div>
            </div>

            {/* room hilights */}
            <div className='flex flex-col md:flex-row md:justify-between mt-10'>
                <div className='flex flex-col'>
                    <h1 className='text-3xl md:text-4xl'>Experience Luxury Like Never Before</h1>
                    <div className='flex flex-wrap items-center mt-3 mb-6 gap-4'>
                        {
                            room.amenities.map((item, index) => {
                                return (
                                    <div key={index} className='flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100'>
                                        <img src={facilityIcons[item]} alt="" className='h-5 w-5' />
                                        <p className='text-xs'>{item}</p>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
                {/* room price */}
                <p className='text-2xl font-medium'>$ {room.pricePerNight} / night</p>
            </div>

            {/* check-in / out form */}
            <form className='flex flex-row md:flex-row items-start md:items-center
                justify-between bg-white shadow-[0px_0px_20px_rgba(0,0,0,0.15)] p-6 rounded-xl 
                mx-auto mt-16 max-w-6xl'>

            <div className='flex flex-col flex-wrap md:flex-row items-start md:items-center gap-4 md:gap-10 text-gray-500'>
                <div className='flex flex-col'>
                    <label htmlFor="checkindate" className='font-medium'>Check-In</label>
                    <input type="date" id='checkindate' placeholder='Check-In' className='w-full rounded border border-gray-300
                px-3 py-2 mt-1.5 outline-none' required />
                </div>
            </div>

            <div className='flex flex-col flex-wrap md:flex-row items-start md:items-center gap-4 md:gap-10 text-gray-500'>
                <div className='flex flex-col'>
                    <label htmlFor="checkoutdate" className='font-medium'>Check-Out</label>
                    <input type="date" id='checkoutdate' placeholder='Check-Out' className='w-full rounded border border-gray-300
                px-3 py-2 mt-1.5 outline-none' required />
                </div>
            </div>

            <div className='flex flex-col flex-wrap md:flex-row items-start md:items-center gap-4 md:gap-10 text-gray-500'>
                <div className='flex flex-col'>
                    <label htmlFor="guests" className='font-medium'>Guests</label>
                    <input type="number" id='guests' placeholder='0' className='max-w-20 rounded border border-gray-300 px-3 py-2
                    mt-1.5 outline-none' required />
                </div>
            </div>

            <button type='submit' className='bg-primary hover:primary-dull active:scale-95 transition-all text-white
        rounded-md max-md:w-full max-md:mt-6 md:px-25 py-3 md:py-4 text-base cursor-pointer'>Check Availibity</button>
        </form>

        {/* common specifications */}
        <div className='mt-25 space-y-4'>
            {
                roomCommonData.map((spec, index) => {
                    return(
                        <div key={index} className='flex items-start gap-2'>
                            <img src={spec.icon} alt="" className='w-6.5'/>
                            <div>
                                <p className='text-base'>{spec.title}</p>
                                <p className='text-gray-500'>{spec.description}</p>
                            </div>
                        </div>
                    )
                })
            }
        </div>

        <div className='max-w-3xl border-y border-gray-300 my-15 py-10 text-gray-500'>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusamus fugiat maxime repellendus illo! Assumenda quod quibusdam sint commodi eaque incidunt mollitia minus maxime repellat, praesentium illo inventore consequuntur dolorem vero!</p>
        </div>

        {/* hosted by */}
        <div className='flex flex-col items-start gap-4'>
            <div className='flex gap-4'>
                <img src={assets.guestsIcon} alt="Host" className='h-10 w-10 mD:h-18 md:w-18 rounded-ful' />
                <div>
                    <p className='text-lg md:text-xl'>Hosted by {room.hotel.name}</p>
                    <div className='flex items-center mt-1'>
                        <Starrating/>
                        <p className='ml-2'>200+ reviews</p>
                    </div>
                </div>
            </div>
            <button className='px-6 py-2.5 mt-4 rounded text-white bg-primary hover:bg-primary
            -dull transition-all cursor-pointer'>Contact Now</button>

        </div>

        </div>
    )
}

export default Roomdetails