import styles from "./styles.module.css";

export default function Canva() {
  return (
    <canvas
      className={styles.canvas}
      id="pong"
      width="1000"
      height="600"
    ></canvas>
  );
}
