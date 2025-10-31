import React from "react";
import { FaPhone, FaRegClock, FaRegNewspaper } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const HomeSix = () => {
  const Contact = [
    {
      icon: <FaLocationDot />,
      Icolor:"text-[#ffaf00]",
      Title: "Postal Address",
      Tcolor:"text-[#ea3d84]",
      T1: "Smiles Kindergarten",
      T2: "123 Pudukkottai",
      T3: "Tamilnadu, 622805",
    },
    {
      icon: <FaPhone />,
      Icolor:"text-[#0ced75]",
      Title: "Phone & Email",
      Tcolor:"text-[#19bdc5]",
      T1: "Phone: 1 910-626-85255",
      T2: "Fax: 1 910-626-85266",
      T3: "contact@smiles.com",
    },
    {
      icon: <FaRegClock />,
      Icolor:"text-[#ea3d84]",
      Tcolor:"text-[#0ced75]",
      Title:"Business Hours",
      T1: "Monday – Friday",
      T2: "08.30 – 17.30",
      T3: "Weekend Closed",
    },
    {
      icon: <FaRegNewspaper />,
      Icolor:"text-[#19bdc5]",
      Tcolor:"text-[#ea3d84]",
      Title: "Sessions",
      T1: "Mornings, 08:30 – 12:30",
      T2: "Afternoons, 13:30 – 17:30",
      T3: "Full Day, 08:30 – 17:30",
    },
  ];
  return (
    <>
      <div className="py-10 md:py-20" >
        <div className="flex flex-col items-center space-y-3  ">
        <h1 className="gamja-flower-regular text-lg md:text-2xl">Contact us</h1>
        <h1 className="gamja-flower-regular text-2xl md:text-6xl">Our Address & Contact Details</h1>
        <h1 className="border w-20"></h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 py-8 lg:py-10 space-y-10  "> 
        {Contact ?.map((items, cont) =>
        <div key={cont} className="text-center space-y-2 ">
          <div className={`text-4xl place-items-center  ${items.Icolor}`}>{items.icon}</div>
          <h1 className={`gamja-flower-regular text-4xl md:text-5xl  ${items.Tcolor}`}>{items.Title}</h1>
          <h2 className="text-gray-600 text-sm md:text-base">{items.T1}</h2>
          <h3 className="text-gray-600 text-sm md:text-base">{items.T2}</h3>
          <h4 className="text-gray-600 text-sm md:text-base">{items.T3}</h4>
        </div> 
        )}</div>
        
      </div>
    </>
  );
};

export default HomeSix;
