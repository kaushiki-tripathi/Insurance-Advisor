import React from "react";
import { awards } from "../data/awards";

const AwardsRecognition = () => {
  return (
    <>
      <div className="text-center mt-30">
      <div className="inline-flex items-center gap-4">
        <div className="h-[2px] w-12 bg-yellow-400"></div>

        <span className="text-yellow-400 uppercase tracking-[4px] font-semibold text-sm">
          Awards and Recognitions
        </span>

        <div className="h-[2px] w-12 bg-yellow-400"></div>
      </div>


          <p className="mt-5 max-w-3xl mx-auto text-lg text-gray-400 leading-8">
            Every award and certificate reflects years of dedication,
            customer trust, and commitment towards securing families with
            the right financial protection.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-1 justify-items-center md:grid-cols-2 lg:grid-cols-3">

          {awards.map((award, index) => (

            <div
              key={index}
              className=" max-w-[325px] w-full group cursor-pointer rounded-3xl overflow-hidden b
              order border-gray-800 bg-[#151515] transition-all duration-500 hover:-translate-y-3 hover:border-yellow-400 hover:shadow-[0_0_40px_rgba(250,204,21,0.18)]"
            >

              {/* Image */}
              <div className="overflow-hidden aspect-[4/3]">

                <img
                  src={award.image}
                  alt={award.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 ease-in-out"
                />

              </div>

              {/* Content */}

              <div className="p-6">

                {/* Year */}

                <span className="inline-block rounded-lg bg-yellow-400 px-4 py-2 text-sm font-bold text-black">
                  {award.year}
                </span>

                {/* Title */}

                <h3 className="mt-5 text-xl font-semibold text-gray-400 leading-7">
                  {award.title}
                </h3>


              </div>

            </div>
          ))}
        </div>
      </>
  );
};

export default AwardsRecognition;
