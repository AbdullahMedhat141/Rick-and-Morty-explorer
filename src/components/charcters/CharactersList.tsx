import "./CharacterList.css";

import CharacterBox from "./CharacterBox";
import type { Character } from "../../types/rick-morty-types";

type CharacterListProps = {
  charactersList: Character[];
};

function CharacterList({ charactersList }: CharacterListProps) {
  return (
    <div className="character-list-container">
      <div className="character-grid">
        {charactersList.map((c) => (
          <CharacterBox key={c.id} character={c} />
        ))}
      </div>
    </div>
  );
}

export default CharacterList;
