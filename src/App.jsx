import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import Eyewear from './Pages/Eyewear';
import Contact from './Pages/Contact';
import Navbar from './Compenents/Navbar';

import Appointment from './Pages/Appointment';
import Footer from './Pages/Footer';



const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      
      <Route path="/" element={<Home />} />
      <Route path="/book" element={<Appointment />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/eyewear" element={<Eyewear />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    <Footer />
    </>
  );
};

export default App;