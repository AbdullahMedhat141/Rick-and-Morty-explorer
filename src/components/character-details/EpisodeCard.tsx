import "./EpisodeCard.css";

import type { Episode } from "../../types/rick-morty-types";
import coverImage from "../../assets/Ricky-and-Morty.jpeg";

type Props = { episode: Episode };

function EpisodeCard({ episode }: Props) {
  return (
    <div className="episode-card">
      <img
        src={coverImage}
        alt="Episode cover"
        loading="lazy"
        width="150"
        height="150"
      />
      <p className="episode-number">{episode.episode}</p>
    </div>
  );
}

export default EpisodeCard;
