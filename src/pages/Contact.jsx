import { Container, Grid, TextInput, Textarea, Button } from "@mantine/core";
import classes from "./Contact.module.css";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";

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
            {/* <img src="/icons/location.png" alt="location" /> */}
            <div className={classes.iconPlaceholder}></div>
            <p className={classes.infoTitle}>Location</p>
            <p className={classes.infoText}>
              90, Olorunfemi Adeyemi Street, Ikeja, Lagos, Nigeria.
            </p>
          </div>

          <div className={classes.infoBox}>
            {/* <img src="/icons/email.png" alt="email" /> */}
            <div className={classes.iconPlaceholder}></div>
            <p className={classes.infoTitle}>E-Mail</p>
            <p className={classes.infoText}>
              info@yourdomain.co.uk
            </p>
          </div>

          <div className={classes.infoBox}>
            {/* <img src="/icons/phone.png" alt="phone" /> */}
            <div className={classes.iconPlaceholder}></div>
            <p className={classes.infoTitle}>Phone</p>
            <p className={classes.infoText}>
              +234 812 345 6789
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
                minRows={5}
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