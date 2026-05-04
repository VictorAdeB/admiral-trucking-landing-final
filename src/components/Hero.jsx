import styles from "./Hero.module.css";

export default function Hero({ title, subtitle }) {
  return (
    <section className={styles.hero}>
      <div className={styles.txtcont}>
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}