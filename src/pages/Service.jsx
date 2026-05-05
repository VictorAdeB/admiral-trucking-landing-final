import { Container, Grid } from "@mantine/core";
import classes from "./Service.module.css";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";

export default function ServicesSection() {
  return (
    <>
     <div>
        <Header />
     </div>
        <div style={{}} />
        <Hero />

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
            },
            {
              title: "Distribution & Warehousing",
              text: "Efficient storage and distribution solutions tailored to your needs.",
            },
            {
              title: "Equipment Leasing",
              text: "Access to modern and reliable equipment for your operations.",
            },
            {
              title: "Support Services",
              text: "Comprehensive support services to ensure smooth operations.",
            },
            {
              title: "Auto Recovery",
              text: "Fast and reliable vehicle recovery services anytime.",
            },
          ].map((item, index) => (
            <div key={index} className={classes.serviceItem}>
              
              {/* <img src={`/images/service-${index}.png`} alt="" /> */}
              <div className={classes.circle}></div>

              <p className={classes.serviceTitle}>{item.title}</p>
              <p className={classes.serviceText}>{item.text}</p>
            </div>
          ))}

        </div>

        {/* Paragraph Section */}
        <div className={classes.textBlock}>
          <p>
            At [Your Company Name], we pride ourselves on delivering exceptional
            logistics and infrastructure services tailored to meet the evolving
            demands of modern businesses. Our expertise spans across multiple
            industries, ensuring that clients receive reliable, efficient, and
            cost-effective solutions.
          </p>

          <p>
            We leverage cutting-edge technology and a highly skilled workforce to
            provide seamless operations from start to finish. Whether it’s
            transportation, warehousing, or equipment leasing, our commitment to
            quality and excellence remains unmatched.
          </p>

          <p>
            Our approach is customer-focused, ensuring that every service we
            deliver aligns with our clients' goals and expectations.
          </p>

          <p>
            With years of experience and a strong reputation in the industry, we
            continue to set the standard for professionalism, safety, and
            reliability.
          </p>
        </div>

        {/* Operational Infrastructure */}
        <h2 className={classes.sectionTitle}>
          Operational Infrastructure
        </h2>

        {/* Tractor Image */}
        {/* <img src="/images/tractor.png" alt="tractor" className={classes.bigImage} /> */}
        <div className={classes.bigImagePlaceholder}></div>

        <div className={classes.textBlock}>
          <p>
            At [Your Company Name Limited], we deploy a wide range of modern
            infrastructure assets to ensure efficiency across all operations.
            These assets are strategically maintained to guarantee reliability
            and safety.
          </p>

          <p>
            Our fleet and equipment are regularly inspected and upgraded to meet
            international standards. This enables us to deliver high-quality
            services consistently across all sectors we operate in.
          </p>

          {/* List */}
          <ul className={classes.list}>
            <li>40 Units HOWO Tractor Heads (30 Tons Axle Load)</li>
            <li>50 Units Flatbed Trailers</li>
            <li>10 Units Lowbed Trailers</li>
            <li>5 Units Fuel Tankers</li>
            <li>3 Units Escort Vehicles</li>
          </ul>
        </div>

        {/* Other Services */}
        <h2 className={classes.sectionTitle}>
          Other Services
        </h2>

        <div className={classes.otherServices}>

          <div className={classes.otherItem}>
            {/* <img src="/images/cargo.png" alt="cargo" /> */}
            <div className={classes.iconLarge}></div>
            <p className={classes.otherTitle}>Cargo</p>
            <p className={classes.otherText}>
              Closed or open haulage related requests tailored to your specific
              operational needs.
            </p>
          </div>

          <div className={classes.otherItem}>
            {/* <img src="/images/gps.png" alt="gps" /> */}
            <div className={classes.iconLarge}></div>
            <p className={classes.otherTitle}>Online GPS</p>
            <p className={classes.otherText}>
              Real-time GPS tracking is also made available through advanced
              monitoring systems to provide full visibility and control over your
              shipments.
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