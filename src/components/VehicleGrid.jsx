// src/components/VehicleGrid.jsx
import React from "react";
import { useVehicleContext } from "../context/VehicleContext";
import VehicleCard from "./VehicleCard";
import EmptyState from "./EmptyState";

const VehicleGrid = () => {
  const { filteredVehicles } = useVehicleContext();

  if (filteredVehicles.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr">
      {filteredVehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  );
};

export default VehicleGrid;
