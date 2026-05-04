import styles from "./Hero.module.css";

export default function Hero({ title }) {
  return (
    <section className={styles.hero}>
      <h1>{title}</h1>
    </section>
  );
}