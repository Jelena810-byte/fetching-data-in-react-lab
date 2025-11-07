// src/components/StarshipSearch/StarshipSearch.jsx

import { useState } from "react";

export default function StarshipSearch({
  displayedCount,
  lastQuery,
  onSearch,
  onReset,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [prevSearchTerm, setPrevSearchTerm] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (searchTerm.trim() === "") return;

    onSearch(searchTerm);

    setPrevSearchTerm(searchTerm);
    setSearchTerm("");
  }

  const showResetButton = lastQuery !== "";

  return (
    <div className="search-container">
      <p><strong>Showing {displayedCount} results</strong></p>

      <p>
        {prevSearchTerm
          ? `Results for: "${prevSearchTerm}"`
          : "Search for a starship by name."}
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={searchTerm}
          placeholder="Enter starship name"
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      {showResetButton && (
        <button onClick={onReset} style={{ marginTop: "10px" }}>
          Show all starships
        </button>
      )}
    </div>
  );
}
