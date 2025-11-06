import React from 'react'
import Button from '../../Components/Button/Index'


const ContactFour = () => {
  return (
    <>
    <div  className="py-10 place-items-center">
        <div className="flex flex-col items-center justify-center space-y-5  ">
          <h1 className="text-2xl md:text-3xl text-gray-600 ">Get In Touch!</h1>
          <h1 className="border-b-2 w-15 md:w-30 text-gray-600  "></h1>
        </div>
        <div>
          <form action="">
            <div className="py-10 w-full  space-y-3  md:space-y-5 ">
              <div className="md:space-x-5 flex flex-col md:flex-row  space-y-3 md:space-y-0 ">
                <input
                  type="text"
                  placeholder="Name" required
                  className="border text-lg md:text-2xl p-3 md:p-5    "
                />

                <input
                  type="text"
                  placeholder="Email" required
                  className="border text-lg md:text-2xl p-3 md:p-5 "
                />
              </div>
              <div className="md:space-x-5 flex flex-col md:flex-row space-y-3 md:space-y-0">
                <input
                  type="text"
                  placeholder="Phone" required
                  className="border text-lg md:text-2xl p-3 md:p-5"
                />
                <input
                  type="text"
                  placeholder="Subject" required
                  className="border text-lg md:text-2xl p-3 md:p-5"
                />
              </div>

              <textarea
                name="Message"
                placeholder="Message" required
                className="border w-full text-lg md:text-2xl p-3 md:p-5 text-gray-600"
              >
                Message
              </textarea>
              <div>
                 <Button title="Read More" btn="bg-amber-300 text-white   " />
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default ContactFour