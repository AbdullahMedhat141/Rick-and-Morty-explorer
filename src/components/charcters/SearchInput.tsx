import "./SearchInput.css";

import { useEffect, useState } from "react";
import { fetchCharacterByName } from "../../api/rick-morty-api";
import type { Character } from "../../types/rick-morty-types";

type SearchInputProps = {
  setCharactersList: React.Dispatch<React.SetStateAction<Character[]>>;
};

function SearchInput({ setCharactersList }: SearchInputProps) {
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    if (query.trim() === "") return;

    async function search() {
      const characters = await fetchCharacterByName(query);
      setCharactersList(characters);
    }

    search();
  }, [query, setCharactersList]);

  return (
    <input
      type="text"
      placeholder="Search for a character..."
      className="search-input"
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

export default SearchInput;
