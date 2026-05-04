import styles from "./Career.module.css";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

function Career() {
  return (
    <>
      <Hero title="Career" />
    
    <div className={styles.contentwrapper}>
      <div className={styles.content}>

      

        {/* <img src="/images/career.jpg" alt="jobs" /> */}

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
  <li>Logistics Manager</li>
  <li>Warehouse Managers</li>
  <li>Truck Drivers</li>
  <li>Marketing Executives</li>
</ul>
      </div>
    </div>

     <div style={{width: "auto"}}>
      <Footer />
      </div>
      
    </>
  );
}

export default Career;
