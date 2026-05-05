import React, { useState } from 'react';
// import  "./App.css"
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Landing from './Pages/Landing';
import AboutUs from './pages/AboutUs';
import Career from './pages/Career';
import Tracking from './pages/Tracking';
import ContactSection from './pages/Contact';
import ServicesSection from './pages/Service';


function App() {


  return (
    <>
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/about-us" element={<AboutUs />} />
    <Route path="/careers" element={<Career />} />
    <Route path="/tracking" element={<Tracking />} />
    <Route path="/contact-us" element={<ContactSection />} />
    <Route path="/services" element={<ServicesSection />} />
    {/* <Route path="/about-us" element={<AboutUs />} />
    <Route path="/service" element={<Service />} />
    <Route path="/dashboard" element={<Dashboard />} /> */}
    
   

  </Routes>
</BrowserRouter>
    </>
  )
}

export default App
