import Link from "next/link";
import { getAlbum, URL } from "../utils/constants";
import ImageWrapper from "./ImageWrapper";
import styles from "./story.module.css";

export function Frames({
  album,
  shots,
  caption,
  wide = false,
  priority = false,
}) {
  const { folder } = getAlbum(album);
  const images = shots.map(([id, alt]) => ({
    src: URL + "/" + folder + "/" + id + ".jpeg",
    alt,
    width: 1050,
    height: 1400,
  }));
  return (
    <figure className={wide ? styles.wide : styles.frames}>
      <ImageWrapper
        images={images}
        priority={priority}
        layout={images.length > 1 ? styles.pair : styles.single}
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Finish({ album, country }) {
  return (
    <div className={styles.finish}>
      <Link href={"/photos/" + album}>
        All {getAlbum(album).imageCount} photos →
      </Link>
      <a href={"https://www.jameshurley.ie/travel#" + country}>
        Explore the globe ↗
      </a>
    </div>
  );
}

export function Route() {
  return (
    <figure className={styles.route}>
      <svg
        viewBox="0 0 540 208"
        aria-label="Illustrated route from Humantay Lake over Salkantay Pass to the forest, Aguas Calientes and Machu Picchu"
        role="img"
      >
        <path
          fill="#8bbba4"
          opacity=".22"
          d="M0 164 62 91 103 124 169 34 202 86 228 62 332 163 414 130 446 145 484 92 540 151V208H0Z"
        />
        <path
          fill="none"
          stroke="currentColor"
          opacity=".42"
          d="M0 164 62 91 103 124 169 34 202 86 228 62 332 163 414 130 446 145 484 92 540 151M135 81l25-13 12 9 10-10 15 11M207 88l21-12 25 12M461 124l21-13 12 14 8-7"
        />
        <path
          fill="none"
          stroke="var(--orange)"
          strokeWidth="3"
          strokeDasharray="5 5"
          d="M49 129Q85 175 163 58C213 76 212 144 287 148S368 205 402 171Q426 113 483 118"
        />
        {[
          [49, 129],
          [163, 58],
          [287, 148],
          [402, 171],
          [483, 118],
        ].map(([x, y]) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r={5}
            fill="var(--ink)"
            stroke="var(--paper)"
            strokeWidth="2"
          />
        ))}
        <g
          fill="currentColor"
          fontSize="16"
          textAnchor="middle"
          fontWeight="600"
        >
          <text x="75" y="178">
            Humantay
          </text>
          <text x="167" y="22">
            Salkantay Pass
          </text>
          <text x="308" y="124">
            Cloud forest
          </text>
          <text x="405" y="197">
            Aguas Calientes
          </text>
          <text x="467" y="78">
            Machu Picchu
          </text>
        </g>
      </svg>
      <figcaption>
        Route sketch · About 69 km on foot · Pass at 4,630 m<br />
        Distances follow a{" "}
        <a href="https://www.qosqoexpeditions.com/treks-and-adventure/salkantay-trek-5-days/">
          typical itinerary
        </a>
        . Actual distances vary by route.
      </figcaption>
    </figure>
  );
}
