// components/SortDropdown.jsx
import React from "react";
import { SortAsc } from "lucide-react";
import { useVehicleContext } from "../context/VehicleContext";

const SortDropdown = () => {
  const { sortBy, setSortBy } = useVehicleContext();

  return (
    <div className="relative min-w-[200px]">
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="w-full appearance-none pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white cursor-pointer"
      >
        <option value="name">Sort by Name (A-Z)</option>
        <option value="price-asc">Sort by Price (Low to High)</option>
        <option value="price-desc">Sort by Price (High to Low)</option>
      </select>
      <SortAsc className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
    </div>
  );
};

export default SortDropdown;