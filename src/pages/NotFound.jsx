import { useNavigate } from "react-router-dom";
// import { HiOutlineArrowNarrowLeft } from "react-icons/hi";
import { FaArrowLeft } from "react-icons/fa";
import Hero from "../Components/Hero";
import classes from "./NotFound.module.css";
import mainLogo from "../assets/admiral-trucker-logo.png";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div>
    

      <main className={classes.notFoundWrapper}>
          <div className={classes.btnWrapper}>
        <button 
          onClick={() => navigate("/")} 
          className={classes.backButton}
        >
          <FaArrowLeft className={classes.btnIcons} />
          Go Back Home
        </button>
      </div>

        <Hero 
          title="No Page Found" 
          subtitle="Error 404" 
          addtxt="Lost in Transit" 
        />
        
        <section className={classes.contentSection}>
          <div className={classes.container}>
            <div className={classes.messageBox}>
              <h2 className={classes.errorCode}>404</h2>
              <p className={classes.errorMessage}>
                The page you're looking for doesn't exist or has been moved. 
              </p>
            </div>
          </div>
        </section>
        
        {/* <div className={classes.footerWrapper}>
          <img src={mainLogo} alt="Admiral Trucker Logo" className={classes.footerLogo} />
        </div> */}
      </main>
    </div>
  );
};

export default NotFound;
