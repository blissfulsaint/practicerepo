import { FaHeart, FaRegHeart } from "react-icons/fa";
import classes from './Favorite.module.css';

interface FavoriteProps {
  favorite: boolean,
  onClick: () => void
}

export default function Favorite({favorite, onClick}: FavoriteProps) {
  return (
    <button type="button" onClick={onClick} className={classes.heart} aria-label={favorite ? "Remove from favorites" : "Add to favorites"} aria-pressed={favorite}>
      {favorite ? (
        <FaHeart />
      ) : (
        <FaRegHeart />
      )}
    </button>
  )
}