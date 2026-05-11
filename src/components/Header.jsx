import { useState, useEffect } from "react";
import { Drawer } from "@mantine/core";
import classes from "./Header.module.css";
import { NavLink } from "react-router-dom";
import mainLogo from "../assets/admiral-trucker-logo.png";

function Header() {
  const [opened, setOpened] = useState(false);

  const toggleMenu = () => setOpened((o) => !o);
  const closeMenu = () => setOpened(false);

  // Close drawer on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setOpened(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

   // 👇 Reusable NavLink class logic
    const getNavClass = ({ isActive }) =>
    `${classes.navlink} ${isActive ? classes.active : ""}`;

  return (
    <div>
      <section className={classes.herosection}>
        <header className={classes.siteheader}>
          <div className={classes.headercontent}>
            {/* Logo */}
            {/* <div className={classes.logocont}> */}
            <img
              className={classes.logo}
              alt="Admiral Trucker Logo"
              src={mainLogo}
            />
            {/* </div> */}

            {/* Desktop Navigation */}
            <ul className={classes.navlinks}>
              <li>
                <NavLink to="/" className={getNavClass}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about-us" className={getNavClass}>
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" className={getNavClass}>
                  Services
                </NavLink>
              </li>
              <li>
                <NavLink to="/tracking" className={getNavClass}>
                  Tracking
                </NavLink>
              </li>
              <li>
                <NavLink to="/careers" className={getNavClass}>
                  Career
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact-us" className={getNavClass}>
                  Contact Us
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Hamburger */}
          <div className={classes.harmcont}>
            <div
              className={`${classes.hamburger} ${opened ? classes.open : ""}`}
              onClick={toggleMenu}
            >
              <span className={classes.top}></span>
              <span className={classes.middle}></span>
              <span className={classes.bottom}></span>
            </div>
          </div>
        </header>

        {/* Mobile Drawer */}
        <Drawer
          opened={opened}
          onClose={closeMenu}
          position="right"
          size="80%"
          padding="md"
          withCloseButton={false}
          zIndex={1000}
        >
        <div className={classes.drawerlogo}>
           <img
              className={classes.logos}
              alt="Admiral Trucker Logo"
              src={mainLogo}
            />
        </div>
          <ul className={classes.drawerNav}>
            <li>
              <NavLink to="/" className={getNavClass} onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about-us" className={getNavClass} onClick={closeMenu}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/services" className={getNavClass} onClick={closeMenu}>
                Services
              </NavLink>
            </li>
            <li>
                <NavLink to="/tracking" className={getNavClass}>
                  Tracking
                </NavLink>
              </li>
              <li>
                <NavLink to="/careers" className={getNavClass}>
                  Career
                </NavLink>
              </li>
            <li>
              <NavLink to="/contact-us" className={getNavClass} onClick={closeMenu}>
                Contact Us
              </NavLink>
            </li>
          </ul>
        </Drawer>
      </section>
    </div>
  );
}

export default Header;