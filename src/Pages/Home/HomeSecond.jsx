import React from "react";
import K1 from "../../assets/kid-1.png";
import K2 from "../../assets/Kid-2.png";
import K3 from "../../assets/Kid-3.png";
import K4 from "../../assets/kid-4.png";

const HomeSecond = () => {
  const Image = [
    { Src: K1, Stage: "Young Toddlers", Month: "(12 months - 23 months)", Scolor: "text-[#ea3d84]" ,Mcolor:"text-gray-600"},
    { Src: K2, Stage: "Toddlers", Month: "(2 year old)", Scolor: "text-[#ffaf00]" ,Mcolor:"text-gray-600"  },
    { Src: K3, Stage: "Preschoolers", Month: "(3 year old)",Scolor: "text-[#0ced75]" ,Mcolor:"text-gray-600"  },
    { Src: K4, Stage: "Pre-K", Month: "(Pre-K For All)", Scolor: "text-[#19bdc5]" ,Mcolor:"text-gray-600" }
  ];
  return (
    <>
      <div className="py-10 md:py-20">
        <div className="flex flex-col items-center space-y-5">
          <h1 className="text-lg md:text-xl lg:text-2xl gamja-flower-regular">Best Childcare Techniques</h1>
          <h1 className="text-3xl md:text-5xl lg:text-7xl gamja-flower-regular">Welcome to Jix kindergarten</h1>
          <h1 className="border   w-30 "></h1>
        </div>
        <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 py-7  ">
          {Image?.map((items, i) => (
            <div className="place-items-center space-y-3 gamja-flower-regular">
              <img key={i} src={items.Src} alt="kid image" />
              <h1 className={`text-2xl md:text-3xl ${items.Scolor}`}>{items.Stage}</h1>
              <h1 className={`text-base md:text-lg ${items.Mcolor}`}>{items.Month}</h1>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default HomeSecond;
