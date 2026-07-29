import advisorImage from "../assets/images/advisor-image.jpeg";
// import { Check } from "lucide-react";


function AboutHero() {
  return (
    <section className="py-8 md:py-16 lg:py-18 bg-white overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col-reverse lg:flex-row justify-between items-center lg:items-start gap-8 md:gap-12 lg:gap-16">

          {/* Left Content */}

          <div className="flex-1 text-center lg:text-left">

            <span className="inline-flex items-center rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold text-yellow-700">
              About Your Advisor
            </span>

            <h1 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-gray-900">
              Trusted Advice Today, 
              <br />
              <span className="text-yellow-500"> Financial Security Tomorrow.</span>
            </h1>

            <p className="mt-4 lg:mt-6 text-sm md:text-base lg:text-lg leading-relaxed lg:leading-8 max-w-2xl mx-auto lg:mx-0">
              My objective is to help you choose the right LIC plans with complete transparency, and continued support throughout
              your insurance journey.
            </p>

            <div className="mt-6 lg:mt-8">

              <div className="flex items-center justify-center lg:justify-start gap-2">
                <span className="text-yellow-500 text-xl">✔</span>
                <span className="text-gray-700 font-medium">
                  Personalized LIC Policy Guidance
                </span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2">
                <span className="text-yellow-500 text-xl">✔</span>
                <span className="text-gray-700 font-medium">
                  Transparent & Honest Recommendations
                </span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-2">
                <span className="text-yellow-500 text-xl">✔</span>
                <span className="text-gray-700 font-medium">
                  Lifetime Claim & Policy Support
                </span>
              </div>

            </div>

            <div className="mt-6 lg:mt-8 flex flex-wrap justify-center lg:justify-start items-center gap-3 lg:gap-4">

              <button className="bg-yellow-400 px-5 py-2.5 lg:px-6 lg:py-3 rounded-lg text-sm lg:text-base font-semibold hover:bg-yellow-500 transition-colors duration-300">
                Schedule Free Consultation
              </button>

              <button className="border border-gray-300 hover:bg-gray-100 transition duration-300 px-7 py-3 rounded-lg font-semibold cursor-pointer">
                View LIC Plans
              </button>

            </div>

          </div>

          {/* Right Image */}

          <div className="flex-1 flex justify-center lg:justify-evenly w-full lg:mt-8 relative">

            <div className="absolute -top-5 -left-4 bg-white shadow-lg rounded-xl px-5 py-4 hidden lg:block">

              <p className="text-3xl font-bold text-gray-900">
                20+
              </p>

              <p className="text-sm text-gray-500">
                Years Experience
              </p>

            </div>

            <img
              src={advisorImage}
              alt="LIC Advisor"
              className="w-full max-w-[280px] sm:max-w-sm lg:max-w-md rounded-2xl lg:rounded-3xl shadow-xl lg:shadow-2xl"
            />

            <div className="absolute -bottom-6 -right-4 bg-yellow-400 rounded-xl shadow-lg px-6 py-4 hidden lg:block">

              <p className="text-3xl font-bold text-gray-900">
                500+
              </p>

              <p className="text-sm font-medium">
                Families Guided
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutHero;