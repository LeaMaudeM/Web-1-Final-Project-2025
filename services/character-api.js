/**
 * An async function that fetches character data from the PokeAPI based on the provided name.
 * @param {string} name
 * @returns {Promise<object|null>} The character data as a JSON object, or null if an error occurs.
 */

export async function fetchCharacters(name) {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    if (!response.ok) {
      throw new Error("Unable to fetch from API", response);
    }
    const res = await response.json();
    return res;
  } catch (error) {
    console.log("Error in fetchCharacters:", error);
    // return something that is safe to prevent the program from crashing.
    return null;
  }
}
