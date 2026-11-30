import React from 'react'

function Card({userPrice,btnText="visit me ->"}){ // parameter are the values that we passed. it wrape in {}
  // acessing the passed value by {varible} if we not pass value it take default one. & other way to pass default {varible || defaultValue}
  // In parameter (props) => then we can access the varible by . like props.varible
    return(
        <div>
             <div className="min-h-screen bg-gray-100 flex justify-center items-center p-5">

      {/* Card */}
      <div className="bg-white w-80 rounded-2xl shadow-xl overflow-hidden">

        {/* Image */}
        <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
          alt="Headphones"
          className="w-full h-52 object-cover"
        />

        {/* Card Content */}
        <div className="p-5">

          <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
            Best Seller
          </span>

          <h2 className="text-2xl font-bold text-gray-800 mt-3">
            Premium Headphones
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Experience high-quality sound with comfortable
            wireless headphones.
          </p>

          {/* Price */}
          <div className="flex items-center gap-3 mt-4">
            <span className="text-2xl font-bold text-blue-600">
              {userPrice} 
            </span>

            <span className="text-gray-400 line-through">
              ₹3,999
            </span>
          </div>

          {/* Button */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-lg mt-5 font-semibold transition">
            {btnText}
          </button>

        </div>
      </div>

    </div>
        </div>
    )
}

export default Card