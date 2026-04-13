// src/components/VehicleCard.jsx
import React from "react";
import { Star, DollarSign } from "lucide-react";

const VehicleCard = ({ vehicle }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full">
      {/* Image Container - Fixed height, full width */}
      <div className="relative h-56 w-full overflow-hidden bg-gray-200">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        {/* Badge */}
        <div className="absolute top-2 right-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          {vehicle.category}
        </div>
      </div>

      {/* Content - Flexible */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2 min-h-[56px]">
          {vehicle.name}
        </h3>

        {/* Details */}
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>📅 {vehicle.year}</span>
          <span>📊 {vehicle.mileage.toLocaleString()} mi</span>
          <span>🎨 {vehicle.color}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < vehicle.rating
                  ? "text-yellow-400 fill-current"
                  : "text-gray-300"
              }`}
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">({vehicle.rating})</span>
        </div>

        {/* Price and Button - Margin top auto pushes to bottom */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-baseline gap-1">
            <DollarSign className="w-4 h-4 text-green-600" />
            <span className="text-2xl font-bold text-green-600">
              {vehicle.price.toLocaleString()}
            </span>
          </div>
          <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-lg transition">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;
