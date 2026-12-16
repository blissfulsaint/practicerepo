import SearchBar from "./SearchBar";
import DisplayToggle from "./DisplayToggle";

import type { ChangeEvent } from "react";

import classes from './Header.module.css';

interface HeaderProps {
  onSearch: (event: ChangeEvent<HTMLInputElement>) => void,
  onHandleDisplay: (show: boolean) => void,
  showingFavorites: boolean,
  favoritesCount: number,
  searchValue: string
}

export default function Header({onSearch, onHandleDisplay, showingFavorites, favoritesCount, searchValue}: HeaderProps) {
  console.log()
  return (
    <header className={classes.header}>
      <SearchBar onSearch={onSearch} searchValue={searchValue} />
      <DisplayToggle onHandleDisplay={ onHandleDisplay} showingFavorites={showingFavorites} favoritesCount={favoritesCount} />
    </header>
  )
}