import { Link } from "react-router-dom";
import starIcon from "../assets/logo.svg";
import locationIcon from "../assets/logo.svg";
import { assets, roomsDummyData } from '../assets/assets'


export default function Hotels() {
  return (
    <div className=" p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {roomsDummyData.slice(0, 4).map((room) => (
          <Link
            to={`/rooms/${room._id}`}
            key={room._id}
            className="bg-white rounded-xl shadow p-3"
          >
            {/* IMAGE */}
            <img
              src={room.images[0]}
              alt="room"
              className="w-full h-40 object-cover rounded-lg"
            />

            {/* CONTENT */}
            <div className="mt-3">
              {/* NAME + RATING */}
              <div className="flex items-center justify-between">
                <p className="font-semibold text-gray-800">
                  {room.hotel.name}
                </p>
                <div className="flex items-center gap-1 text-sm">
                  <img src={assets.starIconFilled} alt="star" className="w-4 h-4" />
                  4.5
                </div>
              </div>

              {/* ADDRESS */}
              <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                <img
                  src={assets.locationFilledIcon}
                  alt="location"
                  className="w-4 h-4"
                />
                <span>{room.hotel.address}</span>
              </div>

              {/* PRICE + BUTTON */}
              <div className="flex items-center justify-between mt-3">
                <p className="font-semibold text-gray-800">
                  ${room.pricePerNight}
                  <span className="text-sm text-gray-500"> / night</span>
                </p>

                <button className="px-3 py-1.5 text-sm border rounded border-gray-300 hover:bg-gray-50">
                  Book Now
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
