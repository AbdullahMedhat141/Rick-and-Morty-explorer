import type { Character } from "../../types/rick-morty-types";

type Props = { character: Character };

function CharacterHeader({ character }: Props) {
  return (
    <div className="character-header">
      <img
        src={character.image}
        alt={character.name}
        width="250"
        height="250"
      />
      <h2>{character.name}</h2>
    </div>
  );
}

export default CharacterHeader;
