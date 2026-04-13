// context/VehicleContext.jsx
import { createContext, useContext } from "react";

const VehicleContext = createContext();

export const useVehicleContext = () => {
  const context = useContext(VehicleContext);
  if (!context) {
    throw new Error("useVehicleContext must be used within VehicleProvider");
  }
  return context;
};

export default VehicleContext;