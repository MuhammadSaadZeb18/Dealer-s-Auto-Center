// components/ErrorState.jsx
import React from "react";

const ErrorState = ({ message }) => {
  return (
    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg my-8">
      <div className="flex items-center">
        <span className="text-2xl mr-3">⚠️</span>
        <div>
          <p className="font-semibold text-red-800">Error loading vehicles</p>
          <p className="text-red-600">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default ErrorState;
