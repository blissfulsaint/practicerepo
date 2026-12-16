import PokemonCard from "./PokemonCard";
import Header from "./Header";
import Modal from "./Modal";
import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";

import classes from './PokemonCardList.module.css';
import PokemonDetails from "./PokemonDetails";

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
  types: {type: {name: string}}[],
  favorite: boolean
}

export default function PokemonCardList() {
  const [pokemonList, setPokemonList] = useState<PokemonDetailItem[]>([]);
  const [search, setSearch] = useState('');
  const [displayFavorites, setDisplayFavorites] = useState(false);
  const [selectedPokemonId, setSelectedPokemonId] = useState<number | null>(null);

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
            types: detailedPokemonData.types,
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

  function handleDisplayDetails(targetId: number) {
    setSelectedPokemonId(targetId);
  }

  function unselectPokemonId() {
    setSelectedPokemonId(null);
  }

  const filteredPokemonList = pokemonList.filter(
    pokemon => pokemon.name.toLowerCase().includes(search.toLowerCase()) && (!displayFavorites || pokemon.favorite)
  );

  const favoritesCount = pokemonList.filter(pokemon => pokemon.favorite).length

  const selectedPokemon = pokemonList.find(
    pokemon => pokemon.id === selectedPokemonId
  )

  return (
    <>
      <Header onSearch={handleSearch} onHandleDisplay={handleDisplayFavorites} showingFavorites={displayFavorites} favoritesCount={favoritesCount} searchValue={search} />
      {search.length > 0 && (
        <p>{filteredPokemonList.length} matches found</p>
      )}
      {!loading ? (
        <div className={classes.cardList}>
          {filteredPokemonList.map(pokemon => {
            return <PokemonCard pokemon={pokemon} key={pokemon.id} onToggleFavorite={() => toggleFavorite(pokemon.id)} onDisplayDetails={() => handleDisplayDetails(pokemon.id)} favorite={pokemon.favorite} />
          })}
        </div>
      ) : (
        <p>Catching Pokemon...</p>
      )}
      {selectedPokemon && (
        <Modal onClose={unselectPokemonId}>
          <PokemonDetails pokemon={selectedPokemon} />
        </Modal>
      )}
    </>
  )
}