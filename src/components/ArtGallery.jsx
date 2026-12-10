import React, { useEffect, useState } from 'react';
import { ART_ORDER, ART_ROWS } from '../data/projects';

// Every picture or animation under the Art tab, flattened (carousels are opened up) and put in
// the order set in the data file. Anything not listed there goes at the end.
function collectTiles(projects) {
  const tiles = [];
  projects.forEach(({ media }) => {
    if (media.type === 'carousel') {
      media.images.forEach(img => tiles.push({ type: 'image', src: img.src, alt: img.alt, ratio: img.ratio }));
    } else {
      tiles.push({ type: media.type === 'video' ? 'video' : 'image', src: media.src, alt: media.alt, ratio: media.ratio });
    }
  });
  const rank = tile => {
    const i = ART_ORDER.indexOf(tile.src);
    return i === -1 ? ART_ORDER.length : i;
  };
  return tiles.sort((a, b) => rank(a) - rank(b));
}

// Cut the tiles into rows of the given sizes; leftovers form a final row.
function toRows(tiles, sizes) {
  const rows = [];
  let index = 0;
  sizes.forEach(size => {
    if (index < tiles.length) rows.push(tiles.slice(index, index + size));
    index += size;
  });
  if (index < tiles.length) rows.push(tiles.slice(index));
  return rows;
}

function useIsNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 770px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 770px)');
    const onChange = e => setNarrow(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return narrow;
}

export default function ArtGallery({ projects, onOpenLightbox }) {
  const narrow = useIsNarrow();
  const tiles = collectTiles(projects);
  // phones: two across (three in the last row) instead of the wide-screen rows
  const sizes = narrow ? [2, 2, 2, 2, 2, 3] : ART_ROWS;
  const rows = toRows(tiles, sizes);

  return (
    <div className="art-gallery">
      {rows.map((row, r) => (
        <div className="art-row" key={r}>
          {row.map((tile, i) => {
            const ratio = tile.ratio || 1;
            return (
              <button
                key={`${tile.src}-${i}`}
                type="button"
                className="art-tile"
                style={{ '--ratio': ratio }}
                aria-label={`View larger: ${tile.alt}`}
                onClick={() => onOpenLightbox(tile.src, tile.alt, tile.type)}
              >
                {tile.type === 'video' ? (
                  <video src={tile.src} aria-label={tile.alt} autoPlay loop muted playsInline preload="metadata" />
                ) : (
                  <img src={tile.src} alt={tile.alt} loading="lazy" draggable="false" />
                )}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
