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
    <section className="bg-white py-5 px-20 ">
      <div className="max-5xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="mt-20 text-4xl md:text-5xl font-bold text-black">
            Hear From Our Happy Clients
          </h2>

          <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-500 leading-relaxed">
            Trusted by families who chose the right insurance with confidence.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group bg-[#181818] border border-white/10 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 hover:border-yellow-400/40 hover:shadow-2xl cursor-pointer"
            >
              <div className="flex items-center gap-1 mt-6">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="mt-6 text-gray-300 text-lg leading-8 min-h-[140px]">
                "{testimonial.review}"
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                <div>
                  <h4 className="text-white font-semibold text-lg">
                    {testimonial.name}
                  </h4>

                  <p className="text-gray-400 text-sm mt-1">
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
