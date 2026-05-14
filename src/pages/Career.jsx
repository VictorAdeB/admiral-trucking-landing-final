import styles from "./Career.module.css";
import Hero from "../components/Hero";
import Footer from "../Components/Footer";
import Jobs from "../asset/pngwing.com - 2022-10-16T135632 1.png";
import Header from "../Components/Header";

function Career() {
  return (
    <>
    <div>
      <Header />
    </div>
      <Hero title="Career"  />
    
    <div className={styles.contentwrapper}>
      <div className={styles.content}>

      

        <img src={Jobs} alt="jobs" className={styles.jobImage} />
          <div className={styles.jobDetails}>
          <p>
            Admiral Trucker is not like working for any other company. We only recruit
            the best as we expect you to take responsibility for our clients and for
            yourself from day one. We strongly believe that you should have the chance
            to take your career in whatever direction you want to.
          </p>

          <p>
            Opportunities for employment are always available in the following
            disciplines:
          </p>

          <ul className={styles.joblist}>
            <li> <span style={{marginLeft:""}}>Logistics Manager</span></li>
            <li> <span style={{marginLeft:""}}>Warehouse Managers</span></li>
            <li> <span style={{marginLeft:""}}>Truck Drivers</span></li>
            <li> <span style={{marginLeft:""}}>Marketing Executives</span></li>
          </ul>
          </div>

      </div>
    </div>

     <div style={{width: "auto"}}>
      <Footer />
      </div>
      
    </>
  );
}

export default Career;
