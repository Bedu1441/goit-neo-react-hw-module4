import Modal from "react-modal";
import styles from "./ImageModal.module.css";

Modal.setAppElement("#root");

export default function ImageModal({ isOpen, onClose, image }) {
  if (!image) return null;

  const authorName = image.user?.name || "Unknown";
  const authorLink = image.user?.links?.html;
  const likes = image.likes ?? 0;
  const desc = image.description || image.alt_description || "No description";

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      shouldCloseOnOverlayClick
      className={styles.modal}
      overlayClassName={styles.overlay}
    >
      <button className={styles.close} type="button" onClick={onClose}>
        ✕
      </button>

      <img
        className={styles.img}
        src={image.urls.regular}
        alt={image.alt_description || "Image"}
      />

      <div className={styles.meta}>
        <p className={styles.desc}>{desc}</p>
        <p className={styles.line}>
          Author:{" "}
          {authorLink ? (
            <a href={authorLink} target="_blank" rel="noreferrer">
              {authorName}
            </a>
          ) : (
            authorName
          )}
        </p>
        <p className={styles.line}>Likes: {likes}</p>
      </div>
    </Modal>
  );
}
