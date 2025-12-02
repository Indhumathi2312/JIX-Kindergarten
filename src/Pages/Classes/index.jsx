import React from "react";
import Background from "../../Components/Background/Index";
import Classes1 from "../../assets/Classes1.webp";
import HomeSecond from "../../Components/HomeSecond/Index";
import ClassesThird from "./ClassesThird";
import HomeFour from "../../Components/HomeFour/Index";


const Classes = () => {
  return (
    <>
      <Background img={Classes1} title="Classes" bg="bg-amber-500" />
      <HomeSecond />
      <ClassesThird/>
      <HomeFour/>
      
    </>
  );
};

export default Classes;
