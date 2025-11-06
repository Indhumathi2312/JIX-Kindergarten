import Question from "../../Components/Question";
import F1 from "../../assets/FAQ2.png";

const FAQSecond = () => {
  return (
    <>
      <div className="flex flex-col md:flex-row items-center justify-around py-10 md:py-20 px-10">
        <div>
          <img src={F1} alt="" className="lg:w-70 w-50  " />
        </div>
        <div className="flex flex-col justify-center items-center space-y-5 md:space-y-3 ">
          <div className="space-y-3   ">
            <h1 className="gamja-flower-regular text-4xl lg:text-5xl">General Question</h1>
            <div className="flex justify-center">
              <h1 className="border w-20 "></h1>
            </div>
          </div>
          <div className="  space-y-3 ">
            <Question Ques="Does my child have to take a nap?">
              Nap time is encouraged but not mandatory.Children are given a
              quiet time to rest or relax.If your child doesn’t sleep, they can
              engage in calm activities.
            </Question>
            <Question Ques="How much do your programs cost?">
              Our program fees vary based on the age group and schedule.We offer
              flexible options for half-day and full-day programs.Please contact
              our office for detailed pricing information
            </Question>
            <Question Ques="How can I enroll at your kindergarten?">
              You can enroll by visiting our school or filling out the online
              admission form Our staff will guide you through the registration
              process.Submit the required documents and confirm your child’s
              enrollment.
            </Question>
            <Question Ques="What should I pack in my child's pack?">
              Pack a healthy snack, a water bottle, and a change of
              clothes.Include any comfort items your child
            </Question>
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQSecond;
