import { Container, Grid } from "@mantine/core";
import classes from "./Service.module.css";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Truck1 from "../asset/Group 17.png";
import Truck2 from "../asset/Group 16.png";
import Truck3 from "../asset/Group 15.png";
import Support from "../asset/Group 18.png";
import Truck4 from "../asset/Group 19.png";
import Forklift from "../asset/forklifting.jpg";
import GPS from "../asset/gps.svg";
import Box from "../asset/box.svg";

export default function ServicesSection( ) {
  return (
    <>
     <div>
        <Header />
     </div>
        <div style={{}} />
        <Hero title="Our Services" 
        subtitle="Operational Infrastructure" 
        addtxt="Other Services" 

        />

    <div className={classes.wrapper}>
      <Container size="lg">

        {/* Top Heading */}
        <h2 className={classes.mainTitle}>
          We provide quality services in the following areas:
        </h2>

        {/* Five Services */}
        <div className={classes.servicesRow}>
          
          {[
            {
              title: "Road Haulage & Logistics",
              text: "Safe and efficient transportation of goods across locations.",
              images: Truck1,
              alts: "Truck"
            },
            {
              title: "Distribution & Warehousing",
              text: "Efficient storage and distribution solutions tailored to your needs.",
              images: Truck2,
              alts: "Crane Truck"
            },
            {
              title: "Equipment Leasing",
              text: "Access to modern and reliable equipment for your operations.",
              images: Truck3,
              alts: "Forklift"
            },
            {
              title: "Support Services",
              text: "Comprehensive support services to ensure smooth operations.",
              images: Support,
              alts: "Person with headeset"   
            },
            {
              title: "Auto Recovery",
              text: "Fast and reliable vehicle recovery services anytime.",
              images: Truck4,
              alts: "Tow Truck"
            },
          ].map((item, index) => (
            <div key={index} className={classes.serviceItem}>
              
              <img src={item.images} alt={item.alts} />
              {/* <div className={classes.circle}></div> */}

              <p className={classes.serviceTitle}>{item.title}</p>
              {/* <p className={classes.serviceText}>{item.text}</p> */}
            </div>
          ))}

        </div>

        {/* Paragraph Section */}
        <div className={classes.textBlock}>
          <p>
           In the line of duty, we have satisfactorily hauled telecommunications mast, generators and allied base station infrastructure for Nigeria's leading Global Systems of Mobile Communications (GSM) service providers nationwide; shipped powerrelated equipments, like transformers to various part of the country and Fast Moving Consumer Goods (FMCG) on nationwide scale for multinationals and indigeneous conglomerate operating in Nigeria.
          </p>

          <p>
            At Admiral Trucker (Nig) Limited, we understand that the cost of shipment is miniscule to the cost that would haunt our clients if their shipment do not arrive as schedule and safely too. This understanding drives our operations which, even in our short history as a corporate entity, has make our client take prompt and efficient delivery completion rate as a matter of course!
          </p>

          <p>
            With optimal organisation of man and machine, our strength lies in prompt and safe shipment management. It is our aim to continue to exceed the expectations of our clients, by offering outstanding customer service through increased flexibility and innovative approaches to grow their businesses.
          </p>

          <p>
            With years of experience and a strong reputation in the industry, we
            continue to set the standard for professionalism, safety, and
            reliability.
          </p>

          <p>
            We are a breath of fresh air in Nigeria's fast-growing haulage and laugistics sector. Our "can-do" spirit makes Admiral Trucker (Nig) Limited the idea choice of a logistics firm to handle your shipment and delivery needs.
          </p>

        </div>

        {/* Operational Infrastructure */}
        <h2 className={classes.sectionTitle}>
          Operational Infrastructure
        </h2>

        {/* Tractor Image */}
        <img src={Forklift} alt="tractor" className={classes.bigImage} />
        {/* <div className={classes.bigImagePlaceholder}></div> */}

        <div className={classes.textBlock}>
          <p>
           At Admiral Trucker (Nig) Limited, we subscribe to the concept of aiming for the ideal, hence our sustained approach to improved services delivery with the best suited equipment and current technologies.
          </p>

          <p>
           We also recognise that our customers have specified needs that are not mutually compatible. In our effort to provide seamless, service-sensitive and headache-free logistics solutions, Admiral Trucker (Nig) Limited offers diverse trailers/articulated vehicles configurations in Nigeria.
          </p>

          <p>
            Our growing pool of experienced and committed drivers are always ready to give you excellent performance which our clients have to expect from us, with our expanding operational infrastructure as highlighted below:
          </p>

          {/* List */}
          <ul className={classes.list}>
            <li> <span>45-tons IVECO EUROSTAR Super 25 Tandem-Axle fitted Flat-Bed Trailers</span> </li>
            <li> <span>45-tons IVECO EUROSTAR Super 25 Tandem-Axle fitted Oil Tankers</span> </li>
            <li> <span>18-tons HIAB fitted IVECO CARGO Trucks</span> </li>
            <li> <span style={{marginLeft: "10px"}}>18-ton IVECO CARGO Trucks for dry cargoes</span> </li>
            <li> <span>18-ton IVECO CARGO Recovery Trucks</span> </li>
          </ul>
        </div>

        {/* Other Services */}
        <h2 className={classes.sectionTitle}>
          Other Services
        </h2>

        <div className={classes.otherServices}>

          <div className={classes.otherItem}>
            <img src={Box} alt="cargo" width={120} height={120} />
            {/* <div className={classes.iconLarge}></div> */}
            <p className={classes.otherTitle}>Cargo</p>
            <p className={classes.otherText}>
             Goods-In-Transit Insurance which ensures that your cargo gets additional value protection
            </p>
          </div>

          <div className={classes.otherItem}>
            <img src={GPS} alt="gps" width={120} height={120} />
            {/* <div className={classes.iconLarge}></div> */}
            <p className={classes.otherTitle}>Online GPS</p>
            <p className={classes.otherText}>
              Online GPS Tracking via the Admiral Trucker (Nig) Limited website which allows you to check and/or track your own freight and even secure a proof of delivery from your laptop or personal computer.
            </p>
          </div>

        </div>

      </Container>
    </div>
        
    <div>
        <Footer />
    </div>
    </>
  );
}