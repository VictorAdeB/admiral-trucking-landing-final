
import { useState, } from "react";
import classes from "./Landing.module.css";
// import mainLogo from "../assets/screenshot--8--1-1.png";
import rider from "../assets/rectangle-13.svg";
import truck from "../assets/rectangle-14.svg";
import trucks from "../assets/rectangle-17.svg";
import NigeriaMap from "../asset/Mapdots.png";
// import Delivery from "../assets/group-11.png";
import newsImg from "../assets/rectangle-19.svg";
import newsImage from "../assets/rectangle-20.svg";
import Footer from "../components/Footer";
import Header from "../components/Header";
import NumberOne from "../asset/Group 4.svg"
import NumberTwo from "../asset/Group 4 (2).svg"
import NumberThree from "../asset/Group 5.svg";
import NumberFour from "../asset/Group 6.svg";


function Landing() {

    const [isOpen, setIsOpen] = useState(false);

    // const toggleMenu = () => setIsOpen(!isOpen);
    
   

    //   useEffect(() => {
    //     const handleResize = () => {
    //       if (window.innerWidth > 768) {
    //         setIsOpen(false);
    //       }
    //     };
    
    //     window.addEventListener("resize", handleResize);
    //     return () => window.removeEventListener("resize", handleResize);
    //   }, []);

  return (
   <body>
    {/* <!-- Hero Banner Section --> */}
    <section className={classes.herosection}>
  
        {/* <header className={classes.siteheader}>
            <div className={classes.headercontent}>
     
                <img className={classes.logo} alt="Admiral Trucker Logo" src={mainLogo} />
                
 <ul className={classes.navlinks}>
        <li><a href="#" className={`${classes.heading7bold} ${classes.brandcolor}`}>Home</a></li>
        <li><a href="#about" className={`${classes.heading7} ${classes.brandcolor}`}>About</a></li>
        <li><a href="#services" className={`${classes.heading7} ${classes.brandcolor}`}>Services</a></li>

        <li><a href="#contact" className={`${classes.heading7} ${classes.brandcolor}`}>Contact Us</a></li>
      </ul>

     
            </div>

      
           
      <div className={classes.harmcont}>
      <div className={`${classes.hamburger} ${isOpen ? classes.open : ""}`} onClick={toggleMenu}>
        <span className={classes.top}></span>
        <span className={classes.middle}></span>
        <span className={classes.bottom}></span>
      </div>
      </div>


      <ul className={`${classes.mobilenav} ${isOpen ? classes.open : ""}`}>
        <li><a href="#" onClick={toggleMenu}>Home</a></li>
        <li><a href="#about" onClick={toggleMenu}>About</a></li>
        <li><a href="#services" onClick={toggleMenu}>Services</a></li>
       
        <li><a href="#contact" onClick={toggleMenu}>Contact Us</a></li>
      </ul>


      
        </header> */}
        <div>
            <Header />
        </div>
        
        {/* <!-- Hero Overlay --> */}
        <div style={{width: "100%"}} className={classes.herooverlay}></div>
        
        {/* <!-- Hero Content --> */}
       <div className={`${classes.herocontent} ${isOpen ? classes.heroactivemobile : ""}`}>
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
                </div>
                    </section>
    
    {/* <!-- Resources Section --> */}
    <section className={classes.section}>
        <div className={classes.container}>
            <div className={classes.card} style={{maxWidth: "654px", margin: "30px auto", padding: "2rem"}}>
                <h2 className={`${classes.sectiontitle} ${classes.heading5bold} ${classes.brandcolor}`}>
                Resources
                </h2>

            <div className={`${classes.flex} ${classes.justifycenter} ${classes.itemscenter} ${classes.gap8}`} style={{ flexWrap: "wrap" }}>
            <a
                href="#"
                className={`${classes.textblack} ${classes.anchor}`}
                style={{ fontSize: "24px", textDecoration: "underline" }}
            >
                Road Maps
            </a>

            <div
                style={{ width: "1px", height: "60px", backgroundColor: "#ccc", display: "none" }}
                className={classes.separator}
            ></div>

            <a
                href="#"
                className={`${classes.textblack} ${classes.anchor}`}
                style={{ fontSize: "24px", textDecoration: "underline" }}
            >
                Transportation News
            </a>

            <div
                style={{ width: "1px", height: "60px", backgroundColor: "#ccc", display: "none" }}
                className={classes.separator}
            ></div>

            <a
                href="#"
                className={`${classes.textblack} ${classes.anchor}`}
                style={{ fontSize: "24px", textDecoration: "underline" }}
            >
                Weather
            </a>
            </div>
            </div>
        </div>
    </section>
    
    {/* <!-- About Us Section --> */}
    <section id="about" className={classes.section}>
        <div className={classes.container}>
            <div className={`${classes.grid} ${classes.gridcols2} ${classes.gap8} ${classes.itemscenter}`}>
                <div>
                    <img src={rider} alt="Delivery person with packages" style={{width: "100%", height: "auto", borderRadius: "10px"}} />
                </div>
                
                <div className={`${classes.flex} ${classes.flexcol} ${classes.gap4}`}>
                    <h2 className={`${classes.heading3bold} ${classes.brandcolor}`}>About Us</h2>
                    
                    {/* <p class="heading-7 text-black">
                        We provide nationwide inter-state equipment cum logistics shipment support and general goods haulage services to individuals and corporate establishments across several sectors in Nigeria.
                        <br><br>
                        Our proven expertise is in providing haulage services.
                        <br><br>
                        Following our sustained growth, we are dynamic in responding to the demands of market forces. This is by tailoring services to suit individual customers.
                    </p> */}
                    
                    <a href="#" className={`${classes.btn} ${classes.btnprimary} ${classes.heading6bold}`} style={{width: "fit-content", marginTop: "1rem"}}>Read More</a>
                </div>
            </div>
        </div>
    </section>
    
    {/* <!-- Featured Services Section --> */}
    <section id="services" className={`${classes.section} ${classes.bgbrand}`}>
        <div className={classes.container}>
            <h2 className={`${classes.sectiontitle} ${classes.heading3bold} ${classes.textwhite}`}>Featured Services</h2>
            
            <div className={`${classes.grid} ${classes.gridcols2} ${classes.gap8} ${classes.itemscenter}`}>
                <div>
                    <img src={truck} alt="Transport truck" style={{width: "100%", height: "auto", borderRadius: "10px"}} />
                </div>
                
                <div>
                    <div className={`${classes.textwhite} ${classes.heading7}`} style={{marginBottom: "2rem"}}>
                        <p style={{marginBottom: "1.5rem"}}>
                            Besides Haulage & Logistics, Distribution & WareHousing, and Good-In-Transit Insurance, Equipment Leasing is another important service offered by Admiral Trucker (Nig) Ltd.
                        </p>
                        
                        <p style={{marginBottom: "1.5rem"}}>
                            Equipment leasing is an excellent way to grow your business without significant out of pocket expenses. Leasing offers real advantages including better value, more convenience and greater control.
                        </p>
                        
                        <p>
                            In most cases, the full amount of the equipment, as well as the service, shipping, installation costs and maintenance can be included in the lease. This spreads the cost out evenly over the term of the lease freeing up your money to work harder for you.
                        </p>
                    </div>
                    
                    <div className={`${classes.textwhite} ${classes.heading7}`}>
                        <a href="#contact" className={classes.anchorcont}>Contact Us</a>
                        <span> for our Equipments Leasing services.</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    {/* <!-- Our Edge Section --> */}
    <section className={`${classes.section} ${classes.bgneutralash}`}>
        <div className={classes.container}>
            <div className={`${classes.grid} ${classes.gridcols2} ${classes.gap8}`}>
                {/* <!-- Left side with image --> */}
                <div>
                    <img src={trucks} alt="Logistics trucks" style={{width: "100%", height: "100%", objectFit: "cover"}} />
                </div>
                
                {/* <!-- Right side with content --> */}
                <div className={`${classes.flex} ${classes.flexcol}`} style={{paddingLeft: "2rem"}}>
                    <h2 className={`${classes.heading3bold} ${classes.brandcolor} ${classes.mb16}`}>Our Edge</h2>
                    
                    <div className={`${classes.flex} ${classes.flexcol}`} style={{gap: "2.5rem"}}>
                        <div className={`${classes.flex} ${classes.itemscenter}`}>
                            <div className={`${classes.edgepointbg} ${classes.flex} ${classes.itemscenter} ${classes.justifycenter}`} style={{width: "49px", height: "54px", marginRight: "22px"}}>
                                {/* <span className={`${classes.heading5bold} ${classes.textwhite}`}>1</span> */}
                                <img src={NumberOne} alt="Number One" style={{width: "100%", height: "100%"}} />
                            </div>
                            <div className={`${classes.heading7} ${classes.textblack}`}>
                                State of the art infrastructure for efficient customer services
                            </div>
                        </div>
                        
                        <div className={`${classes.flex} ${classes.itemscenter}`}>
                            <div className={`${classes.edgepointbg} ${classes.flex} ${classes.itemscenter} ${classes.justifycenter}`} style={{width: "49px", height: "54px", marginRight: "22px"}}>
                                {/* <span className={`${classes.heading5bold} ${classes.textwhite}`}>2</span> */}
                                <img src={NumberTwo} alt="Number Two" style={{width: "100%", height: "100%"}} />
                            </div>
                            <div className={`${classes.heading7} ${classes.textblack}`}>
                                Flexibility in response to client's needs
                            </div>
                        </div>
                        
                        <div className={`${classes.flex} ${classes.itemscenter}`}>
                            <div className={`${classes.edgepointbg} ${classes.flex} ${classes.itemscenter} ${classes.justifycenter}`} style={{width: "49px", height: "54px", marginRight: "22px"}}>
                                {/* <span className={`${classes.heading5bold} ${classes.textwhite}`}>3</span> */}
                                <img src={NumberThree} alt="Number Three" style={{width: "100%", height: "100%"}} />
                            </div>
                            <div className={`${classes.heading7} ${classes.textblack}`}>
                                Our services are scalable; which means flexibility to take care of business sizes
                            </div>
                        </div>
                        
                        <div className={`${classes.flex} ${classes.itemscenter}`}>
                            <div className={`${classes.edgepointbg} ${classes.flex} ${classes.itemscenter} ${classes.justifycenter}`} style={{width: "49px", height: "54px", marginRight: "22px"}}>
                                {/* <span className={`${classes.heading5bold} ${classes.textwhite}`}>4</span> */}
                                <img src={NumberFour} alt="Number Four" style={{width: "100%", height: "100%"}} />
                            </div>
                            <div className={`${classes.heading7} ${classes.textblack}`}>
                                Highly committed and motivated staff
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    {/* <!-- Destinations Section --> */}
    <section className={classes.section}>
        <div className={`${classes.container} ${classes.textcenter}`}>
            <h2 className={`${classes.sectiontitle} ${classes.heading3bold} ${classes.brandcolor}`}>Our Destinations</h2>
            
            <div className={`${classes.destinationsbg} ${classes.mxauto} ${classes.mb16} ${classes.imgresize}`} style={{width: "750px", height: "610px", maxWidth: "100%", position: "relative"}}>
                <div style={{position: "relative", width: "503px", height: "501px", top: "59px", margin: "0 auto"}}>
                    <img src={NigeriaMap} className={classes.hiddenimg} alt="Vector map of Nigeria"  />
                    {/* <img src={Delivery} className={classes.hiddenimg} alt="Delivery locations across Nigeria" style={{position: "absolute", width: "503px", height: "501px", top: 0, left: 0}} /> */}
                </div>
            </div>
            
            <p className={`${classes.heading5} ${classes.textblack} ${classes.maxw4xl} ${classes.mxauto} ${classes.textup}`}>
                From the major cities to extremely remote locations, our services, geographically hold no bounds in Nigeria.
            </p>
        </div>
    </section>
    
    {/* <!-- News & Events Section --> */}
    <section className={`${classes.section} ${classes.bgneutralash}`}>
        <div className={classes.container}>
            <h2 className={`${classes.sectiontitle} ${classes.heading3bold} ${classes.brandcolor}`}>News & Events</h2>
            
            <div className={`${classes.grid} ${classes.gridcols2} ${classes.gap8}`}>
                {/* <!-- News Item 1 --> */}
                <div style={{backgroundColor: "black", borderRadius: "20px", overflow: "hidden"}}>
                    <div style={{position: "relative"}}>
                        <img src={newsImg} alt="News image" style={{width: "100%", maxWidth: "100%", height: "395px", objectFit: "cover"}} />
                        <div className={classes.sub1med} style={{position: "absolute", bottom: "1rem", left: "38px", backgroundColor:"white", color: "black", borderRadius: "10px", padding: "0.5rem"}}>
                            January 10, 2009
                        </div>
                    </div>
                    
                    <div style={{padding: "1.25rem 38px"}}>
                        <h3 className={`${classes.heading5bold} ${classes.textwhite} ${classes.mb4}`}>Best Fleet Service - 2008</h3>
                        <p className={`${classes.heading8} ${classes.textwhite} ${classes.mb4}`}>
                            Admiral Trucker won the prestigious 'Best Fleet Service' award for 2008. The MD of the company, Mr Henry Sonowo, was at the event to receive the award
                        </p>
                        <hr style={{borderColor: "rgba(255, 255, 255, 0.2)", margin: "1.5rem 0"}} />
                    </div>
                    
                    <div className={`${classes.flex} ${classes.justifybetween} ${classes.itemscenter}`} style={{padding: "0 37px 1.5rem"}}>
                        <a href="#" className={`${classes.heading8bold} ${classes.textwhite}`}>Read More</a>
                        <svg
                        style={{ width: "24px", height: "24px", color: "white" }}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 5l7 7-7 7"
                        />
                        </svg>
                    </div>
                </div>
                
                {/* <!-- News Item 2 --> */}
                <div style={{backgroundColor: "black", borderRadius: "20px", overflow: "hidden"}}>
                    <div style={{position: "relative"}}>
                        <img src={newsImage} alt="News image" style={{width: "100%", maxWidth: "100%", height: "395px", objectFit: "cover"}} />
                        <div className={classes.sub1med} style={{position: "absolute", bottom: "1rem", left: "38px", backgroundColor: "white", color: "black", borderRadius: "10px", padding: "0.5rem"}}>
                            January 25, 2009
                        </div>
                    </div>
                    
                    <div style={{padding: "1.25rem 38px"}}>
                        <h3 className={`${classes.heading5bold} ${classes.textwhite} ${classes.mb4}`}>3G GPS Tracking System</h3>
                        <p className={`${classes.heading8} ${classes.textwhite} ${classes.mb4}`}>
                            Admiral Trucker (Nig) Limited has just signed a 4-year contract with Globacomm Nigeria, to use its new 3G Tracking System to track her fleets nationwide.
                        </p>
                        <hr style={{borderColor: "rgba(255, 255, 255, 0.2)", margin: "1.5rem 0"}} />
                    </div>
                    
                    <div className={`${classes.flex} ${classes.justifybetween} ${classes.itemscenter}`} style={{padding: "0 37px 1.5rem"}}>
                        <a href="#" className={`${classes.heading8bold} ${classes.textwhite}`}>Read More</a>
                        <svg
                    style={{ width: "24px", height: "24px", color: "white" }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                    />
                    </svg>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <div>
    <Footer />
    </div>

</body>
  );
}

export default Landing;
