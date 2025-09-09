import React from "react";

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="mb-3">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search chats..."
        className="w-full p-2 rounded-md bg-zinc-700 placeholder-gray-400 text-white outline-none"
      />
    </div>
  );
};

export default SearchBar;
