import styles from "./ImageCard.module.css";

export default function ImageCard({ image, onClick }) {
  return (
    <div className={styles.card} onClick={onClick} role="button" tabIndex={0}>
      <img
        className={styles.img}
        src={image.urls.small}
        alt={image.alt_description || "Image"}
        loading="lazy"
      />
    </div>
  );
}
