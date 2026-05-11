import styles from "./Tracking.module.css";
import Hero from "../Components/Hero";
import Footer from "../Components/Footer";
import Trucker from "../asset/pngwing.com - 2022-10-16T135405 1.png"
import Header from "../Components/Header";

function Tracking() {
  return (
    <>
    <div>
      <Header />
    </div>
      <Hero title="Tracking" />
    
    <div className={styles.contentwrapper}>
      <div className={styles.content}>

      

        <img src={Trucker} alt="Location" />

                  <p>Technology plays a major role at Admiral Trucker (Nig) Ltd., from equipment monitoring/tracking to information systems to customer service.
                     Our goal is to drive costs down and efficiency levels up.<br />
<br />
                    In conjuction with Globacomm Telecoms (Glo), our entire fleet is equipped with communication technology. This gives us instant two-way 
                    communications with our drivers for dispatching and directions.<br />
<br />
                    Working with maps and communication devices, our drivers can request directions from their current position to the next stop on their route, 
                    or in the unlikely event of a breakdown, to the nearest service facility.<br />
<br />
                    We monitor the engine data constantly to help our service departments keep our fleet in top performing condition. GPS information from our 
                    tractors allow us to track your loads 24 hours a day, 7 days a week.<br />
</p>

      </div>
    </div>

     <div style={{width: "auto"}}>
      <Footer />
      </div>
    </>
  );
}

export default Tracking;
