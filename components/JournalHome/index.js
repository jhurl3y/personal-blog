import Link from "next/link";
import { getAlbum, URL } from "../../utils/constants";
import ImageComponent from "../ImageComponent";
import Icon from "../Icons";
import styles from "./styles.module.css";

const featured = ["salkantay", "bolivia", "yosemite"].map(getAlbum);

export default function JournalHome() {
  return (
    <section className={styles.photos}>
      <div className="section-title">
        <h2>Photo stories</h2>
        <Link href="/photos" className="text-link">
          All albums <Icon name="arrow" size={16} />
        </Link>
      </div>
      <div className={styles.strip}>
        {featured.map(({ slug, folder, cover = 3, title, story }) => (
          <Link href={story ? "/posts/" + story : "/photos/" + slug} key={slug}>
            <ImageComponent
              src={URL + "/" + folder + "/" + cover + ".jpeg"}
              loading="eager"
              alt=""
              width={480}
              height={320}
              sizes="(max-width:800px) 29vw, 230px"
            />
            {title.split(",")[0]}
          </Link>
        ))}
      </div>
    </section>
  );
}
