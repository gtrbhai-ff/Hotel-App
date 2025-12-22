import React from 'react'
import { assets } from '../assets/assets'

function Starrating({ratting = 4}) {
    return (
        <div className='flex'>
            {Array(5).fill("").map((_, index) => (
                <img src={ratting > index ? assets.starIconFilled : assets.starIconOutlined} alt="" className='
                w-4.5 h-4.5'/>
            ))}
        </div>
    )
}

export default Starrating