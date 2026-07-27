import { testimonials } from "../data/testimonials"
import {
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsPerView = 2;

  const maxIndex = Math.max(0, testimonials.length - cardsPerView);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="bg-white py-10 sm:py-16 px-4 sm:px-8 lg:px-20 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-14">
          <h2 className="mt-4 sm:mt-8 text-2xl sm:text-4xl md:text-5xl font-bold text-black">
            Hear From Our Happy Clients
          </h2>

          <p className="mt-2 sm:mt-3 max-w-2xl mx-auto text-xs sm:text-lg text-gray-500 leading-relaxed">
            Trusted by families who chose the right insurance with confidence.
          </p>
        </div>

        {/* 2 in a row on mobile grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group bg-[#181818] border border-white/10 rounded-xl sm:rounded-3xl p-3 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:border-yellow-400/40 hover:shadow-2xl cursor-pointer"
            >
              <div>
                <div className="flex items-center gap-0.5 sm:gap-1 mt-1 sm:mt-2">
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star
                      key={index}
                      className="fill-yellow-400 text-yellow-400 w-3 h-3 sm:w-4 sm:h-4"
                    />
                  ))}
                </div>
                <p className="mt-2 sm:mt-5 text-gray-300 text-xs sm:text-base leading-tight sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
                  "{testimonial.review}"
                </p>
              </div>

              <div className="flex items-center justify-between pt-2.5 sm:pt-5 mt-3 sm:mt-6 border-t border-white/10">
                <div className="min-w-0">
                  <h4 className="text-white font-semibold text-xs sm:text-lg truncate">
                    {testimonial.name}
                  </h4>

                  <p className="text-gray-400 text-[10px] sm:text-sm mt-0.5 truncate">
                    {testimonial.city}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
