// components/SearchBar.jsx
import React from "react";
import { Search } from "lucide-react";
import { useVehicleContext } from "../context/VehicleContext";

const SearchBar = () => {
  const { searchTerm, setSearchTerm } = useVehicleContext();

  return (
    <div className="flex-1 relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
      <input
        type="text"
        placeholder="Search by vehicle name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
      />
    </div>
  );
};

export default SearchBar;