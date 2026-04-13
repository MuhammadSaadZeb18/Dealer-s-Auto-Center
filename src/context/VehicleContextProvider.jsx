import React, { useState, useEffect, useCallback, useMemo } from "react";
import VehicleContext from "./VehicleContext";
import { carsData } from "../data/carsData";

const VehicleContextProvider = ({ children }) => {
  const [vehicles, setVehicles] = useState([]);
  const [filteredVehicles, setFilteredVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");

  // Load data once
  useEffect(() => {
    const loadData = () => {
      try {
        setVehicles(carsData);
        setFilteredVehicles(carsData);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Filter and sort
  useEffect(() => {
    if (vehicles.length === 0) return;

    let result = [...vehicles];

    // Filter
    if (searchTerm.trim()) {
      result = result.filter((vehicle) =>
        vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    // Sort
    switch (sortBy) {
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    setFilteredVehicles(result);
  }, [searchTerm, sortBy, vehicles]);

  const value = useMemo(
    () => ({
      vehicles,
      filteredVehicles,
      loading,
      error,
      searchTerm,
      setSearchTerm,
      sortBy,
      setSortBy,
    }),
    [vehicles, filteredVehicles, loading, error, searchTerm, sortBy],
  );

  return (
    <VehicleContext.Provider value={value}>{children}</VehicleContext.Provider>
  );
};

export default VehicleContextProvider;
