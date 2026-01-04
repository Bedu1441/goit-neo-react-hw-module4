import styles from "./ErrorMessage.module.css";

export default function ErrorMessage() {
  return (
    <p className={styles.text}>Oops! Something went wrong. Please try again.</p>
  );
}
