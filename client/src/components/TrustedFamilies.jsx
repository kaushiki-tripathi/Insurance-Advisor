import { trustedStats } from "../data/trustedStats";
import AwardsRecognition from "./AwardsRecognition";

const TrustedFamilies = () => {
  const copies = 3;

  const renderStat = (stat, key) => (
    <div
      key={key}
      className="w-44 sm:w-64 shrink-0 flex flex-col items-center text-center px-3 sm:px-6"
    >
      <img
        src={stat.image}
        alt={stat.label}
        className="h-20 w-20 sm:h-28 sm:w-28 object-contain"
      />

      <h3 className="mt-2 text-lg sm:text-xl font-bold text-yellow-400">
        {stat.numbers}
      </h3>

      <p className="mt-1 text-xs sm:text-base text-gray-300 leading-relaxed">
        {stat.label}
      </p>
    </div>
  );

  return (
    <section className="py-12 sm:py-20 bg-[#171717] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center">
          {/* Small Badge */}
          <div className="inline-flex items-center gap-2 sm:gap-4">
            <div className="h-[2px] w-6 sm:w-12 bg-yellow-400"></div>

            <span className="text-yellow-400 uppercase tracking-[2px] sm:tracking-[4px] font-semibold text-xs sm:text-sm">
              Trusted by Hundreds of Families
            </span>

            <div className="h-[2px] w-6 sm:w-12 bg-yellow-400"></div>
          </div>

          {/* Main Heading */}
          <h2 className="mt-3 text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Building Trust, One Family at a Time
          </h2>

          {/* Subtitle */}
          <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-lg text-gray-400 leading-normal sm:leading-8">
            Helping families protect their future with trusted LIC insurance
            solutions and expert financial guidance.
          </p>

          {/* Marquee */}
          <div className="mt-10 sm:mt-16 overflow-hidden">
            <div className="marquee flex gap-1">
              {Array.from({ length: copies }).map((_, copyIndex) =>
                trustedStats.map((stat, statIndex) =>
                  renderStat(stat, `${copyIndex}-${statIndex}`)
                )
              )}
            </div>
          </div>
        </div>
      </div>

      <AwardsRecognition/>


    </section>
  );
};

export default TrustedFamilies;