import AlbumPreview from "./AlbumPreview";
import styles from "./AlbumsPreviewList.module.css";

export default function AlbumsPreviewList({ albums }) {
  return (
    <div className={styles.grid}>
      {albums.map((album) => (
        <AlbumPreview key={album.slug} album={album} />
      ))}
    </div>
  );
}
