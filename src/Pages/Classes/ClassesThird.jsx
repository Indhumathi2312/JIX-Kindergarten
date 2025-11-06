import React from "react";
import { FaRegUser, FaTree } from "react-icons/fa";
import { LuNotebook } from "react-icons/lu";

const ClassesThird = () => {
  const Activities = [
    {
      icon: <FaRegUser />,
      title: "Enrichment program",
      describe:
        "Our Kindergarten Enrichment Program helps children explore newskills through fun and creative learning experiences. I encourages curiosity, confidence, and a love for learning beyondthe classroom!",
    },
    {
      icon: <FaTree />,
      title: "Summer Camp",
      describe:
        "Our Kindergarten Summer Camp is a season of fun, learning,adventure!Children enjoy art, music, dance, and outdoor play in a joyful environment.Each day is filled with creative activities that spark imagination and teamwork.It’s the perfect way tolearn, laugh, and make happy summer memories!",
    },
    {
      icon: <LuNotebook />,
      title: "Before School",
      describe:
        "Our Before School Program provides a safe and caring start to every child’s dayChildren enjoy calm activities, stories, and playtime before classes begin.It helps them feel happy, confident, and ready to learn.A gentle beginning for a bright and cheerful school day!",
    },
  ];
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center bg-pink-600 justify-around py-10 md:py-20  md:px-10 space-y-5">
        <div className="text-white text-center px-10 space-y-5 ">
          <h1 className="text-3xl md:text-5xl gamja-flower-regular">Additional Activities</h1>
          <h1 className="text-sm md:text-base  md:px-5 gap-5">
            Here’s a neat **paragraph** about kindergarten At our Kindergarten,
            children enjoy a variety of fun and creative activities every day.
            They explore art and craft, sing and dance to joyful music, and
            listen to inspiring stories. Outdoor play and learning games help
            them grow strong, smart, and confident. Every activity is designed
            to make learning enjoyable and build a love for discovery!
          </h1>
        </div>
        <div className=" text-white space-y-5 px-3  md:px-0  ">
          {Activities?.map((items, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center md:gap-5 ">
              <h1 className="text-3xl md:text-5xl">{items.icon}</h1>
              <div className="text-center space-y-3">
                <h1 className="text-2xl md:text-3xl gamja-flower-regular">{items.title}</h1>
                <h1 className="text-sm md:text-base">{items.describe}</h1>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ClassesThird;
