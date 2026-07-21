import heroImage from "../assets/images/hero-image.jpg";

function Hero() {
  const trustPoints = [
    "Licensed LIC Advisor",
    "20+ Years of Experience",
    "Free Consultation",
  ];

  return (
    <section className="px-20 pt-16 pb-24">
      <div className="flex justify-between items-start gap-16">
        {/* Left Side */}
        <div className="flex-1 pr-10">
          <div className="mb-6 inline-flex items-center rounded-full bg-yellow-100 px-4 py-2 text-sm font-medium text-yellow-700">
            🛡️ Trusted LIC Insurance Advisor
          </div>
          <h1 className="text-5xl font-bold leading-tight text-gray-900 max-w-3xl">
            Find the Perfect LIC Plan for Your Family
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-2xl leading-8">
            Get personalized LIC insurance recommendations, compare plans, and
            secure your family's future with expert guidance from a trusted LIC
            advisor.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <button className="bg-yellow-400 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors duration-300 cursor-pointer">
              Get Started
            </button>

            <button className="border border-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 cursor-pointer">
              Explore Plans
            </button>
          </div>

          <div className="mt-10 flex gap-8">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <span className="text-yellow-500 text-lg">⭐</span>
                  <span className="text-gray-700 font-medium">{point}</span>
                </div>
              ))}
            </div>
            
        </div>

        {/* Right Side */}
        <div className="flex-1 flex justify-evenly">
          <img
            src={heroImage}
            alt="Insurance"
            className="max-w-md rounded-3xl shadow-2xl h-auto object-cover mt-2 cursor-pointer transition-transform duration-300 hover:scale-104"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
