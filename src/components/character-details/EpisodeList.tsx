import "./EpisodeList.css";

import type { Episode } from "../../types/rick-morty-types";
import EpisodeCard from "./EpisodeCard";

type Props = { episodes: Episode[] };

function EpisodeList({ episodes }: Props) {
  return (
    <div className="episode-list-container">
      <h3 className="episode-list-title">Episodes</h3>
      <div className="episode-scroll">
        {episodes.map((ep) => (
          <EpisodeCard key={ep.id} episode={ep} />
        ))}
      </div>
    </div>
  );
}

export default EpisodeList;
