import React from "react";
import VehicleContextProvider from "./context/VehicleContextProvider";
import Header from "./components/Header";
import SearchSortBar from "./components/SearchSortBar";
import LoadingState from "./components/LoadingState";
import ErrorState from "./components/ErrorState";
import ResultsCounter from "./components/ResultsCounter";
import VehicleGrid from "./components/VehicleGrid";
import { useVehicleContext } from "./context/VehicleContext";

const DashboardContent = React.memo(() => {
  const { loading, error } = useVehicleContext();

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;

  return (
    <>
      <ResultsCounter />
      <VehicleGrid />
    </>
  );
});

const App = () => {
  return (
    <VehicleContextProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          <Header />
          <SearchSortBar />
          <DashboardContent />
        </div>
      </div>
    </VehicleContextProvider>
  );
};

export default App;
