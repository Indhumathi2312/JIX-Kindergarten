import React from "react";
import { FaQuoteRight } from "react-icons/fa";

const ReviewsSecond = () => {
  const Review = [
    {
      Name: "Jordan Lucas",
      About:
        "We are so happy with this kindergarten! The teachers are kind, caring, and make learning so much fun. ",
      Icolor: "text-blue-500",
    },
    {
      Name: "Evelyn Cooper",
      About:
        "We are very happy with this kindergarten. The teachers are kind and make learning fun every day.",
      Icolor: "text-pink-500",
    },
    {
      Name: "Aaron Bell",
      About:
        "My child enjoys coming to school and has learned so many new things. The staff are caring and supportive.",
      Icolor: "text-amber-500",
    },
    {
      Name: "Jeffrey Flores",
      About:
        "The environment is bright, clean, and full of love. It’s the perfect place for little ones to start learning.",
      Icolor: "text-green-500",
    },
    {
      Name: "Alexander Ramos",
      About:
        "We’ve seen so much improvement in our child’s confidence. The activities here are both fun and educational.",
      Icolor: "text-blue-500",
    },
    {
      Name: "Arthur Peterson",
      About:
        "Th Our child looks forward to school every morning. The kindergarten provides a safe and happy space for learning.e teachers treat every child with patience and warmth. We truly appreciate their dedication and care.",
      Icolor: "text-red-500",
    },
    {
      Name: "Harry James",
      About:
        "Our child looks forward to school every morning. The kindergarten provides a safe and happy space for learning.",
      Icolor: "text-pink-500",
    },
    {
      Name: "Lauren Reynolds",
      About:
        "This school builds strong foundations for young learners. We’re thankful for the amazing staff and joyful environment.",
      Icolor: "text-amber-500",
    },
  ];
  return (
    <>
      <div className="py-10">
        <div className="flex flex-col items-center space-y-3 ">
          <h1 className="text-lg text-amber-900 gamja-flower-regular">
            Best Childcare Techniques
          </h1>
          <h1 className="text-5xl text-pink-500 gamja-flower-regular">
            Parent Reviews
          </h1>
          <h1 className="border w-30"></h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2  px-10 py-8 md:py-10 gap-10">
          {Review?.map((items, i) => (
            <div key={i} className="flex items-center   gap-5 ">
              <div>
                <FaQuoteRight
                  className={`border w-15 h-15 rounded-4xl p-3 text-5xl ${items.Icolor}`}
                />
              </div>
              <div>
                <h1 className={`text-3xl
                   md:text-4xl gamja-flower-regular ${items.Icolor}`}>
                  {items.Name}
                </h1>
                <h1 className="text-amber-900 text-sm md:text-base">{items.About}</h1>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ReviewsSecond;
