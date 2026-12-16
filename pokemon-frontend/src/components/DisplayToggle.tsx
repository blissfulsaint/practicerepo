import classes from './DisplayToggle.module.css';

interface DisplayToggleProps {
  onHandleDisplay: (show: boolean) => void,
  showingFavorites: boolean,
  favoritesCount: number
}

export default function DisplayToggle({onHandleDisplay, showingFavorites, favoritesCount}: DisplayToggleProps) {
  return (
    <div className={classes.filterButtons}>
      <button className={!showingFavorites ? classes.active : ""} onClick={() => onHandleDisplay(false)}>
        All Pokemon
      </button>
      <button
        className={showingFavorites ? classes.active : ""}
        onClick={() => onHandleDisplay(true)}
      >
        Favorites ({favoritesCount})
      </button>
    </div>
  )
}