// components/ActiveFilters.jsx
import React from "react";
import { useVehicleContext } from "../context/VehicleContext";

const ActiveFilters = () => {
  const { searchTerm, setSearchTerm } = useVehicleContext();

  if (!searchTerm) return null;

  return (
    <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
      <span>🔍 Active filter:</span>
      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full flex items-center gap-2">
        {searchTerm}
        <button
          onClick={() => setSearchTerm("")}
          className="hover:text-blue-900 font-bold"
        >
          ✕
        </button>
      </span>
    </div>
  );
};

export default ActiveFilters;
