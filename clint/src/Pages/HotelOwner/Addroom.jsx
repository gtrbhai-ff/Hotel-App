import React, { useState } from 'react'
import Titles from '../../components/Titles'
import { assets } from '../../assets/assets'

function Addroom() {

  const [images, setimages] = useState({
    1: null,
    2: null,
    3: null,
    4: null,
  })

  const [input, setinput] = useState({
    roomtype: "",
    pricepernight: 0,
    amenities: {
      "Free WiFi": false,
      "Free Breakfast": false,
      "Free Service": false,
      "Pool Access": false,
      "Mountain View": false,
    }
  })

  return (
    <form>
      <Titles align="left" font="outfit" title="Add Room" subTitle="Fill in the details carefully and acurate
      room details, pricing, and amenities, to enchance the user booking experience" />

      {/* upload area for images */}
      <p className='mt-10 text-gray-800'>Images</p>
      <div className='grid grid-cols-2 sm:flex gap-4 my-2 flex-wrap'>
        {
          Object.keys(images).map((key) => (
            <label htmlFor={`roomImage${key}`} key={key}>
              <img src={images[key] ? URL.createObjectURL(images[key]) : assets.uploadArea} alt=""
                className='max-h-13 cursor-pointer opacity-80' />
              <input type="file" accept='image/*' id={`roomImage${key}`} hidden
                onChange={(e) => setimages({ ...images, [key]: e.target.files[0] })} />
            </label>
          ))
        }
      </div>
      <div className='w-full flex max-sm:flex-col sm:gap-4 mt-4'>
        <div className='flex-1 max-w-48'>
          <p className='text-gray-800 mt-4'>Room Type</p>
          <select className='border opacity-70 border-gray-300 mt-1 rounded p-2 w-full'
            onChange={(e) => setinput({ ...input, roomtype: e.target.value })} value={input.roomtype}>
            <option value="">Select Room Type</option>
            <option value="Single Bed">Single Bed</option>
            <option value="Double Bed">Double Bed</option>
            <option value="Luxury Bed">Luxury Bed</option>
            <option value="Family Suite">Family Suite</option>
          </select>
        </div>
        <div>
          <p className='mt-4 text-gray-800'>Price <span className='text-xs'>Per Night</span></p>
          <input type="number" placeholder='0' className='border border-gray-300 mt-1 rounded p-2 w-24'
            value={input.pricepernight} onChange={(e) => setinput({ ...input, pricepernight: e.target.value })} />
        </div>
      </div>
      <p className='text-gray-800 mt-4'>Amenities</p>
      <div className='flex flex-col flex-wrap mt-1 text-gray-400 max-w-sm'>
        {
          Object.keys(input.amenities).map((amenitie, index) => (
            <div key={index}>
              <input type="checkbox" id={`amenities${index + 1}`} checked={input.amenities[amenitie]}
                onChange={() => setinput({
                  ...input, amenities: {
                    ...input.amenities,
                    [amenitie]: !input.amenities[amenitie]
                  }
                })} />
                <label htmlFor={`amenities${index + 1}`}> {amenitie}</label>
            </div>
          ))
        }
      </div>
      <button className='bg-primary text-white px-8 py-2 rounded mt-8 cursor-pointer'>Add Room</button>

    </form>
  )
}

export default Addroom