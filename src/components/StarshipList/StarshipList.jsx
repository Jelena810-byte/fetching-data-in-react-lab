// src/components/StarshipList/StarshipList.jsx

import StarshipCard from "../StarshipCard/StarshipCard";

export default function StarshipList({ starships }) {
  if (!starships) return null;

  if (starships.length === 0) {
    return <p>No results found.</p>;
  }

  return (
    <section>
      <ul>
        {starships.map((ship, idx) => (
          <li key={idx}>
            <StarshipCard starship={ship} />
          </li>
        ))}
      </ul>
    </section>
  );
}


