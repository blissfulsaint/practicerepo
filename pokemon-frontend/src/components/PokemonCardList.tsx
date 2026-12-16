import PokemonCard from "./PokemonCard";
import Header from "./Header";
import Modal from "./Modal";
import { useState } from "react";
import type { ChangeEvent } from "react";
import type { PokemonDetailItem } from "../hooks/usePokemon";

import classes from './PokemonCardList.module.css';
import PokemonDetails from "./PokemonDetails";
import usePokemon from "../hooks/usePokemon";

export default function PokemonCardList() {
  const {pokemonList, loading, error, toggleFavorite} = usePokemon();
  const [search, setSearch] = useState('');
  const [displayFavorites, setDisplayFavorites] = useState(false);
  const [selectedPokemonId, setSelectedPokemonId] = useState<number | null>(null);

  if (error) {
    return (<p style={{color: 'red'}}>Error catching Pokemon!</p>)
  }

  function handleSearch(event: ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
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