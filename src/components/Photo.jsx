import { photos } from "../data/content.js";

export default function Photo({ id, caption, h = 8, pos = "center" }) {
  const file = photos[id];
  return (
    <figure className="photo" style={{ "--h": `${h}em` }}>
      {file ? (
        <img src={`${import.meta.env.BASE_URL}photos/${file}`} alt="" style={{ objectPosition: pos }} />
      ) : (
        <div>PHOTO</div>
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
