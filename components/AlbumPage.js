import { useRouter } from "next/router";
import Link from "next/link";
import Icon from "./Icons";
import ImageWrapper from "./ImageWrapper";
import { URL, getAlbum } from "../utils/constants";

const AlbumPage = () => {
  const router = useRouter();
  const { album } = router.query;

  if (!album) return null;

  const albumData = getAlbum(album);

  if (!albumData) {
    return (
      <p>
        Album not found.{" "}
        <Link className="text-link" href="/photos">
          View all albums
        </Link>
      </p>
    );
  }

  const images = Array.from({ length: albumData.imageCount }, (_, index) => ({
    src:
      albumData.photos?.[index] ||
      `${URL}/${albumData.folder}/${index + 1}.jpeg`,
    alt:
      albumData.descriptions?.[index] ||
      `${albumData.title} photograph ${index + 1} of ${albumData.imageCount}`,
    width: 1125,
    height: 888,
  }));

  return (
    <div>
      <Link className="text-link" href="/photos">
        <Icon name="back" />
        All albums
      </Link>
      <div className="section-title">
        <h1>{albumData.title}</h1>
        <p>{albumData.imageCount} photos</p>
      </div>
      {albumData.story && (
        <Link className="story-link" href={"/posts/" + albumData.story}>
          View photo story →
        </Link>
      )}
      <ImageWrapper key={album} images={images} />
    </div>
  );
};

export default AlbumPage;
