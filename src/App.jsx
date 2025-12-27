import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";

import Home from "./Pages/Home.jsx";
import Skills from "./Pages/Skills.jsx"
import Projects from "./Pages/Projects.jsx";
import Contact from "./Pages/Contact.jsx";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>

      <Footer />
    </>
  );
};

export default App;

