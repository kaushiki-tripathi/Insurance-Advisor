import React from "react";
import { awards } from "../data/awards";

const AwardsRecognition = () => {
  return (
    <>
      <div className="text-center mt-12 sm:mt-24 px-4">
        <div className="inline-flex items-center gap-2 sm:gap-4">
          <div className="h-[2px] w-6 sm:w-12 bg-yellow-400"></div>

          <span className="text-yellow-400 uppercase tracking-[2px] sm:tracking-[4px] font-semibold text-xs sm:text-sm">
            Awards and Recognitions
          </span>

          <div className="h-[2px] w-6 sm:w-12 bg-yellow-400"></div>
        </div>

        <p className="mt-3 sm:mt-5 max-w-3xl mx-auto text-sm sm:text-lg text-gray-400 leading-normal sm:leading-8">
          Every award and certificate reflects years of dedication,
          customer trust, and commitment towards securing families with
          the right financial protection.
        </p>
      </div>

      <div className="mt-6 sm:mt-14 max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8 justify-items-center px-4">
        {awards.map((award, index) => (
          <div
            key={index}
            className="max-w-[360px] w-full group cursor-pointer rounded-xl sm:rounded-2xl overflow-hidden border border-gray-800 bg-[#151515] transition-all duration-500 hover:-translate-y-2 hover:border-yellow-400 hover:shadow-[0_0_30px_rgba(250,204,21,0.15)]"
          >
            {/* Image */}
            <div className="overflow-hidden aspect-[4/3] w-full">
              <img
                src={award.image}
                alt={award.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 ease-in-out"
              />
            </div>

            {/* Content */}
            <div className="p-3.5 sm:p-6">
              {/* Year */}
              <span className="inline-block rounded-md sm:rounded-lg bg-yellow-400 px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-sm font-bold text-black">
                {award.year}
              </span>

              {/* Title */}
              <h3 className="mt-2 sm:mt-4 text-xs sm:text-lg font-semibold text-gray-300 leading-snug sm:leading-7 line-clamp-2">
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
