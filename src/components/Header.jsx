
import { useState, useEffect } from "react";
import classes from "./Header.module.css";
import mainLogo from "../assets/screenshot--8--1-1.png";



function Header() {

    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);
    
   

      useEffect(() => {
        const handleResize = () => {
          if (window.innerWidth > 768) {
            setIsOpen(false);
          }
        };
    
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
      }, []);

  return (
   <div>
    {/* <!-- Hero Banner Section --> */}
    <section className={classes.herosection}>
        {/* <!-- Navigation Header --> */}
        <header className={classes.siteheader}>
            <div className={classes.headercontent}>
                {/* <!-- Logo --> */}
                <img className={classes.logo} alt="Admiral Trucker Logo" src={mainLogo} />
                
 {/* Desktop Navigation */}
 <ul className={classes.navlinks}>
        <li><a href="#" className={`${classes.heading7bold} ${classes.brandcolor}`}>Home</a></li>
        <li><a href="#about" className={`${classes.heading7} ${classes.brandcolor}`}>About</a></li>
        <li><a href="#services" className={`${classes.heading7} ${classes.brandcolor}`}>Services</a></li>
        {/* <li><a href="#tracking" className="heading-7 brand-color">Tracking</a></li>
        <li><a href="#career" className="heading-7 brand-color">Career</a></li> */}
        <li><a href="#contact" className={`${classes.heading7} ${classes.brandcolor}`}>Contact Us</a></li>
      </ul>

     
            </div>

             {/* Hamburger Icon */}
           
      <div className={classes.harmcont}>
      <div className={`${classes.hamburger} ${isOpen ? classes.open : ""}`} onClick={toggleMenu}>
        <span className={classes.top}></span>
        <span className={classes.middle}></span>
        <span className={classes.bottom}></span>
      </div>
      </div>

      {/* Mobile Navigation */}
      <ul className={`${classes.mobilenav} ${isOpen ? classes.open : ""}`}>
        <li><a href="#" onClick={toggleMenu}>Home</a></li>
        <li><a href="#about" onClick={toggleMenu}>About</a></li>
        <li><a href="#services" onClick={toggleMenu}>Services</a></li>
        {/* <li><a href="#tracking" onClick={toggleMenu}>Tracking</a></li>
        <li><a href="#career" onClick={toggleMenu}>Career</a></li> */}
        <li><a href="#contact" onClick={toggleMenu}>Contact Us</a></li>
      </ul>
      {/* </div> */}

      
        </header>
        
        {/* <!-- Hero Overlay --> */}
        {/* <div style={{width: "100%"}} className={classes.herooverlay}></div> */}
        
        {/* <!-- Hero Content --> */}
       {/* <div className={`${classes.herocontent} ${isOpen ? classes.heroactivemobile : ""}`}>
            <h1 
                className={`${classes.heading1bold} ${classes.textwhite} ${isOpen ? classes.textactive : ""}`}
            >
                Your partner for first class haulage services
            </h1>

            <p 
                className={`${classes.heading5} ${classes.textwhite}`}
                style={{ marginTop: "60px", maxWidth: "800px" }}
            >
                We provide nationwide inter-state equipment cum logistics shipment support and general goods haulage services to individuals and corporate establishments across several sectors in Nigeria.
            </p>

                <a
                    href="#contact"
                    className={`${classes.btn} ${classes.btnprimary} ${classes.heading5bold}`}
                    style={{ marginTop: "20px", padding: "24px 32px" }}
                >
                    Contact Us
                </a>
                </div> */}
                    </section>
    </div>
  );
}

export default Header;