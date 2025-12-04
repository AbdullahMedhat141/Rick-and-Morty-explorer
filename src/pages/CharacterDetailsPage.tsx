import "./CharacterDetails.css";

import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchCharacterById } from "../api/rick-morty-api";
import type { Character, Episode } from "../types/rick-morty-types";

import CharacterHeader from "../components/character-details/CharacterHeader";
import CharacterInfo from "../components/character-details/CharacterInfo";
import EpisodeList from "../components/character-details/EpisodeList";

function CharacterDetails() {
  const { id } = useParams();
  const [character, setCharacter] = useState<Character | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch character
  useEffect(() => {
    async function load() {
      try {
        const data = await fetchCharacterById(Number(id));
        setCharacter(data);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  useEffect(() => {
    async function loadEpisodes() {
      if (!character) return;

      const data = await Promise.all(
        character.episode.map((url) => fetch(url).then((res) => res.json()))
      );
      setEpisodes(data);
    }
    loadEpisodes();
  }, [character]);

  if (loading) return <h2>Loading...</h2>;
  if (!character) return <h2>Character not found</h2>;

  return (
    <div className="character-details-container">
      <Link className="back-link" to="/">
        ←
      </Link>
      <CharacterHeader character={character} />
      <CharacterInfo character={character} />
      <EpisodeList episodes={episodes} />
    </div>
  );
}

export default CharacterDetails;
