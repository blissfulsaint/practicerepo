import classes from './SearchBar.module.css';
import type { ChangeEvent } from 'react';

interface SearchBarProps {
  onSearch: (event: ChangeEvent<HTMLInputElement>) => void,
  searchValue: string
}

export default function SearchBar({onSearch, searchValue}: SearchBarProps) {
  return (
    <input type="text" className={classes.search} onChange={onSearch} value={searchValue} />
  )
}