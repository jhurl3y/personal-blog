import AlbumsPreviewList from "./AlbumsPreviewList";
import { ALBUMS } from "../utils/constants";

export default function AlbumsPage() {
  return (
    <>
      <div className="section-title">
        <h1>Photo albums</h1>
      </div>
      <AlbumsPreviewList albums={ALBUMS} />
    </>
  );
}
