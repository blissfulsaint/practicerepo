import Favorite from "./Favorite";

import type { PokemonDetailItem } from "../hooks/usePokemon";

import classes from './PokemonCard.module.css';

interface PokemonCardProps {
  pokemon: PokemonDetailItem,
  onToggleFavorite: () => void,
  onDisplayDetails: () => void,
  favorite: boolean
}

export default function PokemonCard({pokemon, onToggleFavorite, onDisplayDetails, favorite}: PokemonCardProps) {
  return (
    <div className={classes.card}>
      <div className={classes.cardHeader}>
        <p>#{pokemon.id}</p>
        <Favorite favorite={favorite} onClick={onToggleFavorite} />
      </div>
      <img src={pokemon.sprite} alt={pokemon.name + " sprite"} />
      <p className="pokemonName">{pokemon.name}</p>
      <p>{pokemon.types[0].type.name}{pokemon.types.length > 1 && ", " + pokemon.types[1].type.name}</p>
      <button type="button" onClick={onDisplayDetails}>View details</button>
    </div>
  )
}