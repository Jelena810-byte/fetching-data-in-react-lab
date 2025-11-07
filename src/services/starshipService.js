// src/services/starshipService.js

export async function index() {
  try {
    let url = "https://swapi.dev/api/starships/";
    let allStarships = [];

    while (url) {
      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("Failed to fetch starships.");
      }

      const data = await res.json();
      allStarships = [...allStarships, ...data.results];

      url = data.next; // continue pagination
    }

    return allStarships;

  } catch (error) {
    console.error("Starship fetch error:", error);
    throw error;
  }
}
