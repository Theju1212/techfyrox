import React from "react";
import "./styles/Home.css";

import Hero from "../components/Hero";
import Visionaries from "../components/Visionaries";
import ServicesSection from "../components/ServicesSection";
import WhatMakesUsDifferent from "../components/WhatMakesUSDifferent";
import ProvenSuccess from "../components/ProvenSuccess";
// import DesignGrid from "../components/DesignGrid";
// import DesignMvp from "../components/DesignMvp";
// import SuccessCard from "../components/SuccessCard";
// import Industries from "../components/Industries";
import Technologies from "../components/Technologies";
import Trusted from "../components/Trusted";
import Perspectives from "../components/Perspectives"; 
import Contact from "../components/Contact";  
import Footer from "../components/Footer";
function Home() {
  return (
    <div className="home-page">
      <Hero />
      <Visionaries />
      <ServicesSection />
      <WhatMakesUsDifferent />
      <ProvenSuccess />
      {/* <SuccessCard />
      <DesignGrid />
      <DesignMvp /> */}
      {/* <Industries /> */}
      <Technologies />
      <Trusted />
      <Perspectives />
      
      <Contact />
      <Footer />
    </div>
  );
}

export default Home;
