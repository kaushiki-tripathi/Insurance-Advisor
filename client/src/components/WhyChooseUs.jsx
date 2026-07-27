import {
  BadgeCheck,
  TrendingUp,
  Shield,
  Users,
} from "lucide-react";

function WhyChooseUs() {
  const features = [
    {
      icon: BadgeCheck,
      title: "Licensed LIC Agent",
      description:
        "Certified and registered LIC advisor committed to providing reliable and transparent insurance guidance.",
    },
    {
      icon: TrendingUp,
      title: "20+ Years of Experience",
      description:
        "Helping individuals and families choose insurance solutions that match their financial goals.",
    },
    {
      icon: Shield,
      title: "1000+ Policies Issued",
      description:
        "A proven track record of assisting clients in securing their future with the right insurance coverage.",
    },
    {
      icon: Users,
      title: "300+ Happy Families",
      description:
        "Trusted by families across Kanpur and nearby regions for dependable insurance advice and lifelong support.",
    },
  ];

  return (
    <section className="bg-[#171717] py-14 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}

        <div className="text-center">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white">
            Why Choose Us?
          </h2>

          <p className="text-gray-400 mt-3 sm:mt-6 max-w-2xl mx-auto text-sm sm:text-lg">
            Experience, trust, and personalized guidance to help you
            protect what matters most.
          </p>
        </div>

        {/* Cards - 2 in one row on mobile */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-8 sm:mt-16">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="
                  bg-[#1F1F1F]
                  border
                  border-yellow-500/20
                  rounded-xl sm:rounded-3xl
                  p-3 sm:p-6
                  text-center
                  flex
                  flex-col
                  items-center
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-yellow-500
                  hover:shadow-2xl
                  hover:shadow-yellow-500/10
                  cursor-pointer
                "
              >
                {/* Icon */}

                <div
                  className="
                    w-9
                    h-9
                    sm:w-16
                    sm:h-16
                    bg-yellow-500
                    rounded-xl
                    sm:rounded-3xl
                    flex
                    items-center
                    justify-center
                    mb-2.5
                    sm:mb-8
                    shrink-0
                  "
                >
                  <Icon className="w-5 h-5 sm:w-10 sm:h-10 text-black" />
                </div>

                {/* Title */}

                <h3 className="text-xs sm:text-xl lg:text-2xl font-bold text-white leading-snug">
                  {feature.title}
                </h3>

                {/* Description */}

                <p className="text-gray-400 mt-1 sm:mt-4 text-[11px] sm:text-base leading-tight sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;