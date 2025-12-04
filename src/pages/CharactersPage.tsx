import "./CharactersPage.css";

import CharacterList from "../components/charcters/CharactersList";
import { useEffect, useState } from "react";
import { fetchAllCharacters } from "../api/rick-morty-api";
import type { Character } from "../types/rick-morty-types";
import SearchInput from "../components/charcters/SearchInput";

function CharactersPage() {
  const [charactersList, setCharactersList] = useState<Character[]>([]);

  useEffect(() => {
    fetchAllCharacters().then((data) => setCharactersList(data));
  }, []);

  return (
    <div className="characters-page">
      <h1 className="page-title">Rick & Morty Explorer</h1>
      <SearchInput setCharactersList={setCharactersList} />
      <CharacterList charactersList={charactersList} />
    </div>
  );
}
export default CharactersPage;
