import heroImage from "../assets/images/hero-image.jpg";


function Hero() {
  const trustPoints = [
    "Licensed LIC Advisor",
    "20+ Years of Experience",
    "Free Consultation",
  ];

  return (
   <section className="py-8 md:py-16 lg:py-18 overflow-hidden">
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-8 md:gap-12 lg:gap-16"> 
        {/* Left Side */}
        <div className="flex-1 pr-0 lg:pr-10 text-center lg:text-left">
          <div className="mb-3 lg:mb-2 inline-flex items-center rounded-full bg-yellow-100 px-3.5 py-1 lg:px-3 lg:py-2 text-xs lg:text-sm font-medium text-yellow-700">
            🛡️ Trusted LIC Insurance Advisor
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-gray-900 max-w-3xl mx-auto lg:mx-0">
            Find the Perfect LIC Plan for Your Family
          </h1>

          <p className="mt-4 lg:mt-6 text-sm md:text-base lg:text-lg text-gray-600 max-w-2xl leading-relaxed lg:leading-8 mx-auto lg:mx-0">
            Get personalized LIC insurance recommendations, compare plans, and
            secure your family's future with expert guidance from a trusted LIC
            advisor.
          </p>

          <div className="mt-6 lg:mt-8 flex flex-wrap justify-center lg:justify-start items-center gap-3 lg:gap-4">
            <button className="bg-yellow-400 px-5 py-2.5 lg:px-6 lg:py-3 rounded-lg text-sm lg:text-base font-semibold hover:bg-yellow-500 transition-colors duration-300 cursor-pointer">
              Get Started
            </button>

            <button className="border border-gray-300 px-5 py-2.5 lg:px-6 lg:py-3 rounded-lg text-sm lg:text-base font-semibold hover:bg-gray-100 transition-colors duration-300 cursor-pointer">
              Explore Plans
            </button>
          </div>

          <div className="mt-6 lg:mt-10 flex flex-wrap justify-center lg:justify-start gap-4 lg:gap-8">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <span className="text-yellow-500 text-base lg:text-lg">⭐</span>
                  <span className="text-gray-700 font-medium text-xs lg:text-base">{point}</span>
                </div>
              ))}
            </div>
            
        </div>

        {/* Right Side */}
        <div className="flex-1 flex justify-center lg:justify-evenly w-full lg:mt-8">
          <img
            src={heroImage}
            alt="Insurance"
            className="w-full  max-w-[280px] sm:max-w-sm lg:max-w-md rounded-2xl lg:rounded-3xl shadow-xl lg:shadow-2xl h-auto object-cover cursor-pointer transition-transform duration-300 hover:scale-104"
          />
        </div>
      </div>
    </div>
    </section>
  );
}

export default Hero;
