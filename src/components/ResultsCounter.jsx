// components/ResultsCounter.jsx
import React from "react";
import { useVehicleContext } from "../context/VehicleContext";

const ResultsCounter = () => {
  const { filteredVehicles } = useVehicleContext();

  return (
    <div className="mb-4 text-sm text-gray-600">
      Found{" "}
      <span className="font-bold text-blue-600">{filteredVehicles.length}</span>{" "}
      vehicles
    </div>
  );
};

export default ResultsCounter;
