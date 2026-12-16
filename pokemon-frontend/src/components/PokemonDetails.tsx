import type { PokemonDetailItem } from "../hooks/usePokemon";

interface PokemonDetailsProps {
  pokemon: PokemonDetailItem
}

export default function PokemonDetails({pokemon}: PokemonDetailsProps) {
  return (
    <>
      <h3 className="pokemonName">Name: {pokemon.name}</h3>
      <p>Height: {pokemon.height / 10} meter{pokemon.height / 10 !== 1 ? "s" : ""}</p>
      <p>Weight: {pokemon.weight / 10} kilogram{pokemon.weight / 10 !== 1 ? "s" : ""}</p>
      <p>Type{pokemon.types.length > 1 && "s"}: {pokemon.types[0].type.name}{pokemon.types.length > 1 && ", " + pokemon.types[1].type.name}</p>
    </>
  )
}