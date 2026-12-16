import PokemonCard from "./PokemonCard";
import Header from "./Header";
import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";

import classes from './PokemonCardList.module.css';

interface PokemonListItem {
  name: string,
  url: string
}

export interface PokemonDetailItem {
  name: string,
  id: number,
  height: number,
  weight: number,
  sprite: string,
  type: string,
  favorite: boolean
}

export default function PokemonCardList() {
  const [pokemonList, setPokemonList] = useState<PokemonDetailItem[]>([]);
  const [search, setSearch] = useState('');
  const [displayFavorites, setDisplayFavorites] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchPokemon() {
      try {
        const pokemonResponse = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
        const pokemonData: PokemonListItem[] = await pokemonResponse.json().then((data) => data.results);
        const pokemonListArray: PokemonDetailItem[] = await Promise.all(pokemonData.map(async (pokemon) => {
          const detailedPokemonResponse = await fetch(pokemon.url);
          const detailedPokemonData = await detailedPokemonResponse.json();
          return {
            id: detailedPokemonData.id,
            name: detailedPokemonData.name,
            height: detailedPokemonData.height,
            weight: detailedPokemonData.weight,
            sprite: detailedPokemonData.sprites.front_default,
            type: detailedPokemonData.types[0].type.name,
            favorite: false
          }
        }));
        setPokemonList(pokemonListArray);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, [])

  if (error) {
    return (<p style={{color: 'red'}}>Error catching Pokemon!</p>)
  }

  function handleSearch(event: ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  function toggleFavorite(targetId: number) {
    setPokemonList(prev =>
      prev.map((pokemon) =>
        pokemon.id === targetId ? {...pokemon, favorite: !pokemon.favorite} : pokemon
      )
    )
  }

  function handleDisplayFavorites(show: boolean) {
    setDisplayFavorites(show);
  }

  const filteredPokemonList = pokemonList.filter(
    pokemon => pokemon.name.toLowerCase().includes(search.toLowerCase()) && (!displayFavorites || pokemon.favorite)
  );

  const favoritesCount = pokemonList.filter(pokemon => pokemon.favorite).length

  return (
    <>
      <Header onSearch={handleSearch} onHandleDisplay={handleDisplayFavorites} showingFavorites={displayFavorites} favoritesCount={favoritesCount} searchValue={search} />
      {search.length > 0 && (
        <p>{filteredPokemonList.length} matches found</p>
      )}
      {!loading ? (
        <div className={classes.cardList}>
          {filteredPokemonList.map(pokemon => {
            return <PokemonCard pokemon={pokemon} key={pokemon.id} onToggleFavorite={() => toggleFavorite(pokemon.id)} favorite={pokemon.favorite} />
          })}
        </div>
      ) : (
        <p>Catching Pokemon...</p>
      )}
    </>
  )
}