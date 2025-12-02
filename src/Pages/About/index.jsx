import React from "react";
import Background from "../../Components/Background/Index";
import About1 from "../../assets/About1.webp"
import Aboutsecond from "./Aboutsecond";
import HomeThird from "../../Components/HomeThird/Index";
import AboutFour from "./AboutFour";

const About = () => {
  return (
    <>
      <Background img={About1} title="About" />
      <Aboutsecond/>
      <HomeThird/>
      <AboutFour/>
    </>
  );
};

export default About;
