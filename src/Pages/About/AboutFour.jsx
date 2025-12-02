import React from "react";
import T1 from "../../assets/Teach1.webp";
import T2 from "../../assets/Teach2.webp";
import T3 from "../../assets/Teach3.webp";
import T4 from "../../assets/teach4.webp";
import T5 from "../../assets/teach5.webp";
import T6 from "../../assets/teach6.webp";

const AboutFour = () => {
  const Teacher = [
    {
      img: T1,
      Name: "Karen Banks",
      Tcolor: "text-blue-500",
      Bcolor: "bg-blue-500/40",
    },
    {
      img: T2,
      Name: "Helen Bishop",
      Tcolor: "text-pink-500",
      Bcolor: "bg-pink-500/40",
    },
    {
      img: T3,
      Name: "Denise Hunt",
      Tcolor: "text-yellow-500",
      Bcolor: "bg-yellow-500/40",
    },
    {
      img: T4,
      Name: "Amber Tran",
      Tcolor: "text-amber-950",
      Bcolor: "bg-amber-950/40",
    },
    {
      img: T5,
      Name: "Amy Guzman",
      Tcolor: "text-green-500",
      Bcolor: "bg-green-500/40",
    },
    {
      img: T6,
      Name: "panmela Sanches",
      Tcolor: "text-pink-500",
      Bcolor: "bg-pink-500/40",
    },
  ];
  return (
    <>
      <div className="py-10 md:py-20">
        <div className="flex flex-col items-center space-y-5">
          <h1 className="text-lg md:text-2xl gamja-flower-regular ">
            highly Training Proffesional
          </h1>
          <h1 className="text-5xl md:text-7xl gamja-flower-regular text-pink-500 ">Ours Teacher</h1>
          <h1 className="border w-30"></h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 py-10 gap-5">
          {Teacher?.map((items, i) => (
            <div key={i} className="place-items-center text-center space-y-5">
              <div
                style={{ backgroundImage: `url(${items.img})` }}
                className={`w-60 h-60 md:w-80 md:h-80 bg-center bg-cover relative rounded-full `}
              >
                <div className= {`absolute inset-0 rounded-full ${items.Bcolor}`}></div>
                <div className="relative "></div>
              </div>
              <div>
                <h1 className={`gamja-flower-regular text-3xl ${items.Tcolor}`}>{items.Name}</h1>
                <h1 className="text-sm md:text-base">Teacher-Educator</h1>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default AboutFour;
