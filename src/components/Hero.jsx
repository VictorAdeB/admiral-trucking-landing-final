import styles from "./Hero.module.css";

export default function Hero({ title, subtitle, addtxt }) {
  return (
    <section className={styles.hero}>
      <div className={styles.txtcont}>
      
      <h1>{title}</h1>

      {subtitle && <p className={styles.txtcolor}> 
      <span>{subtitle}</span> 
      <span> | </span> 
      <span> {addtxt} </span>  
      </p>}

      </div>
    </section>
  );
}