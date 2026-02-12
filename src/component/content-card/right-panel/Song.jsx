import React from "react";
import { sidebar } from "../../../data/rightBar_data";

export default function Song() {
  return (
    <div className="bg-white mx-4 pb-5 border-b border-gray-300">
      <h3 className="text-lg text-start font-bold text-red-600 mb-3">
        Playlist of the Day
      </h3>

      

      <iframe data-testid="embed-iframe" style={{borderRadius: "12px"}}src={`https://open.spotify.com/embed/playlist/${sidebar[3].code}?utm_source=generator&theme=0`} width="100%" height="352" frameBorder="0" allowFullScreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>

      
    </div>
  );
}
