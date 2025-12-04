import "./CharacterBox.css";

import { Link } from "react-router-dom";
import type { Character } from "../../types/rick-morty-types";

type CharacterBoxProps = {
  character: Character;
};

function CharacterBox({ character }: CharacterBoxProps) {
  const { id, name, image } = character;

  return (
    <Link to={`/character/${id}`} className="character-card">
      <img
        src={image}
        alt={name}
        className="character-img"
        loading="lazy"
        width="200"
        height="200"
      />
      <h3 className="character-name">{name}</h3>
    </Link>
  );
}

export default CharacterBox;
