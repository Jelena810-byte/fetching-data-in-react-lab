// src/App.jsx

import { useEffect, useState } from "react";
import * as starshipService from "./services/starshipService";
import StarshipSearch from "./components/StarshipSearch/StarshipSearch";
import StarshipList from "./components/StarshipList/StarshipList";

export default function App() {
  const [starshipsData, setStarshipsData] = useState([]);
  const [displayedStarships, setDisplayedStarships] = useState([]);
  const [lastQuery, setLastQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await starshipService.index();
        setStarshipsData(data);
        setDisplayedStarships(data);
      } catch (error) {
        console.error("Error loading starships:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  function handleSearch(query) {
    const lower = query.toLowerCase();

    const filtered = starshipsData.filter((ship) => {
      return (
        ship.name.toLowerCase().includes(lower) ||
        ship.model.toLowerCase().includes(lower) ||
        ship.manufacturer.toLowerCase().includes(lower) ||
        ship.starship_class.toLowerCase().includes(lower)
      );
    });

    setDisplayedStarships(filtered);
    setLastQuery(query);
  }

  function handleReset() {
    setDisplayedStarships(starshipsData);
    setLastQuery("");
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div className="App">
      <StarshipSearch
        displayedCount={displayedStarships.length}
        lastQuery={lastQuery}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <StarshipList starships={displayedStarships} />
    </div>
  );
}
