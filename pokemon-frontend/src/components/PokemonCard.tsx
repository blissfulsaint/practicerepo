import Favorite from "./Favorite";

import type { PokemonDetailItem } from "./PokemonCardList";

import classes from './PokemonCard.module.css';

interface PokemonCardProps {
  pokemon: PokemonDetailItem,
  onToggleFavorite: (targetId: number) => void,
  favorite: boolean
}

export default function PokemonCard({pokemon, onToggleFavorite, favorite}: PokemonCardProps) {
  return (
    <div className={classes.card}>
      <div className={classes.cardHeader}>
        <p>#{pokemon.id}</p>
        <Favorite favorite={favorite} onClick={() => onToggleFavorite(pokemon.id)} />
      </div>
      <img src={pokemon.sprite} alt={pokemon.name + " sprite"} />
      <p>{pokemon.name}</p>
      <p>{pokemon.type}</p>
      <button type="button">View details</button>
    </div>
  )
}