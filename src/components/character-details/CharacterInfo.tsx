import "./CharacterInfo.css";

import type { Character } from "../../types/rick-morty-types";

type Props = { character: Character };

function CharacterInfo({ character }: Props) {
  return (
    <div className="character-info">
      <p>
        <strong>Status:</strong> {character.status}
      </p>
      <p>
        <strong>Species:</strong> {character.species}
      </p>
      <p>
        <strong>Gender:</strong> {character.gender}
      </p>
      <p>
        <strong>Origin:</strong> {character.origin.name}
      </p>
    </div>
  );
}

export default CharacterInfo;
