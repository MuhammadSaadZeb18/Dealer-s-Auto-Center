// components/EmptyState.jsx
import React from "react";

const EmptyState = () => {
  return (
    <div className="text-center py-16 bg-white rounded-xl shadow-sm">
      <span className="text-6xl mb-4 block">🔍</span>
      <h3 className="text-xl font-semibold text-gray-700 mb-2">
        No vehicles found
      </h3>
      <p className="text-gray-500">
        Try adjusting your search or filter criteria
      </p>
    </div>
  );
};

export default EmptyState;