// import { useState, useEffect } from "react";
import classes from "./Footer.module.css";
import minLogo from "../assets/screenshot--8--1.png";


function Footer() {
     function getCurrentYear() {
        return new Date().getFullYear();
      }

  return (
   <div>
    
    {/* <!-- Contact Us Section --> */}
    <footer id="contact" style={{width: "100%"}} className={`${classes.section} ${classes.bgbrand} ${classes.textwhite}`}>
        <div className={classes.container}>
            <div className={`${classes.grid} ${classes.gridcols4} ${classes.gap8}`}>
                {/* <!-- Logo column --> */}
                <div>
                    <img src={minLogo} alt="Admiral Trucker Logo" style={{height: "67px", width: "auto"}} />
                </div>
                
                {/* <!-- Company links column --> */}
                {/* <div className={classes.smflex}> */}
                <div >
                    <h3 className={`${classes.heading6bold} ${classes.mb4}`}>Company</h3>
                    <ul className={classes.footernav} style={{listStyle: "none", padding: "0"}}>
                        <li style={{marginBottom: "1rem"}}><a href="#" className={`${classes.heading7} ${classes.textwhite}`}>Home</a></li>
                        <li style={{marginBottom: "1rem"}}><a href="#about" className={`${classes.heading7} ${classes.textwhite}`}>About</a></li>
                        <li style={{marginBottom: "1rem"}}><a href="#services" className={`${classes.heading7} ${classes.textwhite}`}>Services</a></li>
                        {/* <li style={{marginBottom: "1rem"}}><a href="#tracking" className="heading-7 text-white">Tracking</a></li>
                        <li style={{marginBottom: "1rem"}}><a href="#career" className="heading-7 text-white">Career</a></li> */}
                    </ul>
                </div>
                
                {/* <!-- Services links column --> */}
                <div>
                    <h3 className={`${classes.heading6bold} ${classes.mb4}`}>Services</h3>
                    <ul className={classes.footernav} style={{listStyle: "none", padding: "0"}}>
                        <li style={{marginBottom: "1rem"}}><a href="#" className={`${classes.heading7} ${classes.textwhite}`}>Road Haulage & Logistics</a></li>
                        <li style={{marginBottom: "1rem"}}><a href="#" className={`${classes.heading7} ${classes.textwhite}`}>Distribution & Warehousing</a></li>
                        <li style={{marginBottom: "1rem"}}><a href="#" className={`${classes.heading7} ${classes.textwhite}`}>Equipment Leasing</a></li>
                        <li style={{marginBottom: "1rem"}}><a href="#" className={`${classes.heading7} ${classes.textwhite}`}>Support Services</a></li>
                        <li style={{marginBottom: "1rem"}}><a href="#" className={`${classes.heading7} ${classes.textwhite}`}>Auto Recovery</a></li>
                    </ul>
                </div>
                
                {/* <!-- Contact information column --> */}
                <div>
                    <h3 className={`${classes.heading6bold} ${classes.mb4}`}>Contact Us</h3>
                    <ul className={`${classes.footernav} ${classes.marginauto}`} style={{listStyle: "none", padding: "0"}}>
                        <li style={{marginBottom: "1rem"}}><a href="tel:+2347000009098" className={`${classes.heading7} ${classes.textwhite}`}>+234-7000009098</a></li>
                        <li style={{marginBottom: "1rem", whiteSpace: "wrap" }}><a href="mailto:info@admiraltrucker.net" className={`${classes.heading7} ${classes.textwhite}`}>info@admiraltrucker.net</a></li>
                        <li style={{marginBottom: "1rem"}}><span className={`${classes.heading7} ${classes.textwhite}`}>77th James Street, Lagos State.</span></li>
                        <li style={{marginBottom: "1rem"}}><a href="" className={`${classes.heading7} ${classes.textwhite}`}>admiraltrucker.net</a></li>
                    </ul>
                </div>
                {/* </div> */}
            </div>
            
            {/* <!-- Divider -->Name */}
            <hr style={{margin: "2rem 0", borderColor: "rgba(255, 255, 255, 0.2)"}} />
            
            {/* <!-- Copyright --> */}
            <div className={classes.textcenter}>
                <p className={classes.textwhite}>
                    Copyright © {getCurrentYear()} <span className="">Admiral Trucker Limited</span>. All Rights Reserved.
                </p>
            </div>
        </div>
    </footer>
    
</div>
  );
}

export default Footer;