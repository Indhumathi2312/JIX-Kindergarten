import React from "react";
import C1 from "../../assets/Class1.jpg";
import C2 from "../../assets/Class7.jpg";
import C3 from "../../assets/Class3.jpg";
import C4 from "../../assets/Class4.jpg";
import C5 from "../../assets/Class5.jpg";
import C6 from "../../assets/Class6.jpg";
import Button from "../../Components/Button/Index";
const HomeFour = () => {
  const Classes = [
    {
      src: C1,
      Age: "Age: 2-3 years",
      Tittle: "Summer Science Class",
      Tcolor: "text-[#ea3d84]",
      Bcolor: "bg-[#ea3d84]",
      About:
        "Summer class la kids ku fun-a learning experience Enga activities la play pannitu learn panna easy-ah enjoy pannuvanga",
    },
    {
      src: C2,
      Age: "Age: 3-4 years",
      Tittle: "Basic Sports Classes",
      Tcolor: "text-[#19bdc5]",
      Bcolor: "bg-[#19bdc5]",
      About:
        "Sports classes help kids build energy and teamwork!Through fun games, they develop confidence and stay healthy!",
    },
    {
      src: C3,
      Age: "Age: 1-2 years",
      Tittle: "Tumbling Classes",
      Tcolor: "text-[#ffaf00]",
      Bcolor: "bg-[#ffaf00]",

      About:
        "Tumbling classes help kids improve balance, strength, and flexibility!They learn fun moves while growing confident and active!",
    },
    {
      src: C4,
      Age: "Age: 3-5 years",
      Tittle: "Music Lessons & Classes",
      Tcolor: "text-[#0ced75]",
      Bcolor: "bg-[#0ced75]",

      About:
        "Musical classes help kids explore rhythm and melody with joy!They learn to express themselves creatively through music and songs! Very Enjoyful Sesion",
    },
    {
      src: C5,
      Age: "Age: 2-3 years",
      Tittle: "Storytelling Groups",
      Tcolor: "text-[#ffaf00]",
      Bcolor: "bg-[#ffaf00]",
      About:
        "Storytelling classes spark kids imagination and creativity!They learn to express ideas confidently through fun and engaging stories! very entertainment session",
    },
    {
      src: C6,
      Age: "Age: 1-4 years",
      Tittle: "Art Lessons & Classes",
      Tcolor: "text-[#19bdc5]",
      Bcolor: "bg-[#19bdc5]",
      About:
        "Art classes help kids explore their creativity through colors and imagination!They learn to express their thoughts beautifully through drawings and crafts!",
    },
  ];
  return (
    <>
      <div className="py-10 md:py-20">
        <div className="flex flex-col items-center space-y-5">
          <h1 className="gamja-flower-regular text-lg md:text-xl lg:text-2xl">Our Classes</h1>
          <h1 className="gamja-flower-regular text-2xl md:text-3xl lg:text-5xl">Choose Classes for Your Child </h1>
          <h1 className="border w-30"></h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 py-5 gap-5 md:gap-10 px-5 md:px-10">
          {Classes?.map((items, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <img src={items.src} alt="Class image" />
              <h1 className="text-gray-700 text-lg md:text-xl ">{items.Age}</h1>
              <h1 className={`text-xl md:text-2xl lg:text-3xl gamja-flower-regular  ${items.Tcolor}`}>
                {items.Tittle}
              </h1>
              <h1 className="text-gray-700  text-sm md:text-base px-5 text-center">{items.About}</h1>
              <Button title="Read More" btn={`text-white text-sm md:text-base  ${items.Bcolor}`}  />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default HomeFour;
