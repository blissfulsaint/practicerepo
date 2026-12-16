import { useState, useEffect } from "react";

export interface PokemonDetailItem {
  name: string,
  id: number,
  height: number,
  weight: number,
  sprite: string,
  types: {type: {name: string}}[],
  favorite: boolean
}

interface PokemonListItem {
  name: string,
  url: string
}

export default function usePokemon() {
  const [pokemonList, setPokemonList] = useState<PokemonDetailItem[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchPokemon() {
      try {
        const pokemonResponse = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");

        if (!pokemonResponse.ok) {
          throw new Error(`HTTP error: ${pokemonResponse.status}`);
        }

        const pokemonData: PokemonListItem[] = await pokemonResponse.json().then((data) => data.results);
        const pokemonListArray: PokemonDetailItem[] = await Promise.all(pokemonData.map(async (pokemon) => {
          const detailedPokemonResponse = await fetch(pokemon.url);

          if (!detailedPokemonResponse.ok) {
            throw new Error(`HTTP error: ${detailedPokemonResponse.status}`);
          }
          
          const detailedPokemonData = await detailedPokemonResponse.json();
          return {
            id: detailedPokemonData.id,
            name: detailedPokemonData.name,
            height: detailedPokemonData.height,
            weight: detailedPokemonData.weight,
            sprite: detailedPokemonData.sprites.front_default,
            types: detailedPokemonData.types,
            favorite: false
          }
        }));
        setPokemonList(pokemonListArray);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, [])

  function toggleFavorite(targetId: number) {
    setPokemonList(prev =>
      prev.map((pokemon) =>
        pokemon.id === targetId ? {...pokemon, favorite: !pokemon.favorite} : pokemon
      )
    )
  }

  return {pokemonList, loading, error, toggleFavorite}
}