import Link from "next/link";
import ImageComponent from "../ImageComponent";
import { URL } from "../../utils/constants";
import styles from "./styles.module.css";

export default function AlbumPreview({ album }) {
  const { slug, folder, title, cover, imageCount } = album;
  return (
    <Link href={`/photos/${slug}`} className={styles.album}>
      <div className={styles.frame}>
        <ImageComponent
          src={`${URL}/${folder}/${cover || 1}.jpeg`}
          alt=""
          fill
          sizes="(max-width:600px) 45vw, 230px"
        />
      </div>
      <h2>{title}</h2>
      <p>{imageCount} photos</p>
    </Link>
  );
}
