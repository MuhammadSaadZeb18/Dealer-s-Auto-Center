// components/Header.jsx
import React from "react";

const Header = () => {
  return (
    <div className="text-center mb-8">
      <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
        🚗 Dealer's Auto Center
      </h1>
      <p className="text-gray-600">Premium vehicles at your fingertips</p>
    </div>
  );
};

export default Header;
