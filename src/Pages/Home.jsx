import React from "react";

import Hero from "../components/Hero/Hero.jsx";
import LogoMarquee from "../components/LogoMarquee/LogoMarquee.jsx";
import About from "../components/About/About.jsx";
import SelectedWork from "../components/SelectedWork/SelectedWork.jsx";

import FinalCTA from "../components/FinalCTA/FinalCTA.jsx";

const Home = () => {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <About />
      <SelectedWork />
      
      <FinalCTA />
    </>
  );
};

export default Home;
