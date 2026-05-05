import { Container, Grid, TextInput, Textarea, Button } from "@mantine/core";
import classes from "./Contact.module.css";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Locate from "../asset/location.svg";
import Email from "../asset/sms.svg";
import Phone from "../asset/call.svg";

export default function ContactSection() {
  return (
    <>
    <div>
        <Header />
    </div>

        <div style={{}} />
        <Hero title="Contact Us" />

    <div className={classes.wrapper}>
      <Container size="md">
        
        {/* Header Text */}
        <p className={classes.heading}>
          Fill the form below to send us a message:
        </p>

        {/* Top Info Section */}
        <div className={classes.infoRow}>
          
          <div className={classes.infoBox}>
            <img src={Locate} alt="location" width={100} height={100} />
            {/* <div className={classes.iconPlaceholder}></div> */}
            <p className={classes.infoTitle}>Location</p>
            <p className={classes.infoText}>
              9b, Olatunde Ayoola Ave.,
                Obanikoro, Lagos,
                Nigeria.
            </p>
          </div>

          <div className={classes.infoBox}>
            <img src={Email} width={100} height={100} alt="email" />
            {/* <div className={classes.iconPlaceholder}></div> */}
            <p className={classes.infoTitle}>E-Mail</p>
            <p className={classes.infoText}>
              info@admiraltrucker.net
            </p>
          </div>

          <div className={classes.infoBox}>
            <img src={Phone} alt="phone" width={100} height={100} />
            {/* <div className={classes.iconPlaceholder}></div> */}
            <p className={classes.infoTitle}>Phone</p>
            <p className={classes.infoText}>
              +234-0-8033941484

            </p>
            <p className={classes.infoText}>
              +234-0-8053941484
            </p>
          </div>

        </div>

        {/* Form */}
        <div className={classes.formWrapper}>
          <Grid gutter="md">
            
            {/* First + Last Name */}
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput placeholder="First Name" classNames={{ input: classes.input }} />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput placeholder="Last Name" classNames={{ input: classes.input }} />
            </Grid.Col>

            {/* Business + Phone */}
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput placeholder="Business Name" classNames={{ input: classes.input }} />
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <TextInput placeholder="Phone Number" classNames={{ input: classes.input }} />
            </Grid.Col>

            {/* Email */}
            <Grid.Col span={12}>
              <TextInput placeholder="Email" classNames={{ input: classes.input }} />
            </Grid.Col>

            {/* Message */}
            <Grid.Col span={12}>
              <Textarea
                placeholder="Type your message here"
                minRows={9}
                classNames={{ input: classes.textarea }}
              />
            </Grid.Col>

            {/* Button */}
            <Grid.Col span={12} className={classes.buttonWrapper}>
              <Button className={classes.button}>
                Send Message
              </Button>
            </Grid.Col>

          </Grid>
        </div>

      </Container>
    </div>
      <Footer />

     </>
  );
}