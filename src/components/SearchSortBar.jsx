// components/SearchSortBar.jsx
import React from "react";
import SearchBar from "./SearchBar";
import SortDropdown from "./SortDropdown";
import ActiveFilters from "./ActiveFilters";

const SearchSortBar = () => {
  return (
    <div className="sticky top-0 z-50 bg-white rounded-xl shadow-md p-4 mb-8">
      <div className="flex flex-col md:flex-row gap-4">
        <SearchBar />
        <SortDropdown />
      </div>
      <ActiveFilters />
    </div>
  );
};

export default SearchSortBar;
