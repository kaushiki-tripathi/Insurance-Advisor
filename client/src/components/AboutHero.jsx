import advisorImage from "../assets/images/advisor-image.jpeg";
import {
  Award,
  BadgeCheck,
  Briefcase,
  CalendarDays,
  ShieldCheck,
  User,
  PhoneCall,
  ArrowRight,
} from "lucide-react";

const highlights = [
  "Personalized LIC Planning",
  "Honest & Transparent Advice",
  "Claim Assistance",
  "Lifetime Policy Support",
];

function AboutHero() {
  return (
    <section className="py-8 md:py-16 lg:py-20 bg-gray-50">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
          {/* Header */}

          <div className="bg-gray-900 px-6 py-8 text-center">
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-white">
              Meet Your Trusted LIC Advisor
            </h2>

            <p className="mt-3 text-gray-300 max-w-2xl mx-auto leading-7">
              Dedicated to protecting families with trusted LIC plans, honest
              guidance, and long-term financial security.
            </p>
          </div>

          {/* Body */}

          <div className="p-6 md:p-10 lg:p-14">
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
              {/* LEFT SIDE */}

              <div className="lg:w-1/3">
                <div className="rounded-3xl bg-yellow-100 p-3 sm:p-4 lg:p-5">
                  <img
                    src={advisorImage}
                    alt="Advisor"
                    className="w-full rounded-xl sm:rounded-2xl shadow-lg object-cover transition duration-300 hover:scale-[1.02]"
                  />
                </div>

                <div className="mt-5 rounded-2xl bg-green-50 border border-green-200 p-4">
                  <div className="flex items-center gap-3">
                    <BadgeCheck className="text-green-600" size={22} />

                    <div>
                      <h4 className="font-semibold text-gray-900">
                        Verified LIC Advisor
                      </h4>

                      <p className="text-sm text-gray-600">
                        Trusted by hundreds of families.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 lg:mt-8 border-t border-gray-300 pt-6 lg:pt-8">
                  <p className="text-s font-semibold uppercase tracking-[0.3em] text-yellow-500">
                    My Philosophy
                  </p>

                  <p className="mt-4 text-gray-600 leading-8 italic">
                    "Insurance is not just about policies. It's about protecting
                    dreams, supporting families, and providing peace of mind
                    when it's needed most. Every client deserves honest guidance
                    and lifelong support."
                  </p>
                </div>
                {/* Guinness World Records */}
                <div className="mt-4 border-t border-gray-400 pt-8"></div>
                <div className="mt-2 rounded-2xl border border-gray-300 bg-white p-4 sm:p-5 transition-all duration-300 hover:shadow-2xl ">
                  <div className="flex items-start gap-3 sm:gap-4">
                    {/* Icon */}

                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-yellow-100">
                      <Award className="text-yellow-500" size={24} />
                    </div>

                    {/* Content */}

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-500">
                        Achievement
                      </p>

                      <h4 className="mt-1 text-base sm:text-lg font-bold text-gray-900">
                        Guinness World Records Title Attempt Participant
                      </h4>

                      <p className="mt-3 text-sm sm:text-base leading-6 sm:leading-7 text-gray-600">
                        Proud participant in LIC India's nationwide{" "}
                        <span className="font-medium text-gray-800">
                          Guinness World Records title attempt
                        </span>{" "}
                        for the{" "}
                        <span className="font-medium text-gray-800">
                          Most Life Insurance Policies Sold in 24 Hours
                        </span>
                        , held on{" "}
                        <span className="font-medium text-gray-800">
                          20 January 2025.
                        </span>
                      </p>

                      <button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-yellow-500 transition hover:text-yellow-600 cursor-pointer">
                        View Certificate
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
                
              </div>

              {/* RIGHT SIDE */}

              <div className="lg:w-2/3">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                  Akhilesh Kumar Tripathi
                </h2>

                <p className="mt-4 text-lg font-medium text-yellow-600">
                  CLIA Chief LIC Advisor
                </p>

                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  {/* Club */}

                  <div className="flex gap-4 rounded-2xl border border-gray-200 p-4 sm:p-5">
                    <Award
                      className="text-yellow-500 flex-shrink-0"
                      size={28}
                    />

                    <div>
                      <p className="text-sm text-gray-500">Club Membership</p>

                      <h4 className="font-semibold text-gray-900">
                        ZM Club Member
                      </h4>
                    </div>
                  </div>

                  {/* Agent Code */}

                  <div className="flex gap-4 rounded-2xl border border-gray-200 p-5">
                    <User className="text-yellow-500 flex-shrink-0" size={28} />

                    <div>
                      <p className="text-sm text-gray-500">LIC Agent Code</p>

                      <h4 className="font-semibold text-gray-900">0179023L</h4>
                    </div>
                  </div>

                  {/* Experience */}

                  <div className="flex gap-4 rounded-2xl border border-gray-200 p-5">
                    <Briefcase
                      className="text-yellow-500 flex-shrink-0"
                      size={28}
                    />

                    <div>
                      <p className="text-sm text-gray-500">Experience</p>

                      <h4 className="font-semibold text-gray-900">20+ Years</h4>
                    </div>
                  </div>

                  {/* Serving Since */}

                  <div className="flex gap-4 rounded-2xl border border-gray-200 p-5">
                    <CalendarDays
                      className="text-yellow-500 flex-shrink-0"
                      size={28}
                    />

                    <div>
                      <p className="text-sm text-gray-500">Serving Since</p>

                      <h4 className="font-semibold text-gray-900">2004</h4>
                    </div>
                  </div>
                </div>

                {/* Divider */}

                <div className="my-12 flex items-center gap-4">
                  <div className="h-px flex-1 bg-gray-300"></div>
                </div>

                {/* Quote */}

                <div className="max-w-3xl">
                  <p className="text-sm uppercase tracking-[0.25em] text-yellow-500 font-semibold">
                    My Commitment
                  </p>

                  <h3 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                    Trusted Advice Today,
                    <br />
                    <span className="text-yellow-500">
                      Financial Security Tomorrow.
                    </span>
                  </h3>

                  <p className="mt-8 text-base sm:text-lg leading-8 text-gray-600">
                    Choosing the right insurance is more than selecting a
                    policy—it's about protecting your family's future. My
                    commitment is to provide honest guidance, personalized LIC
                    solutions, and long-term support throughout every stage of
                    your financial journey.
                  </p>
                </div>

                {/* Highlights */}

                <div className="mt-10 grid sm:grid-cols-2 gap-5">
                  {highlights.map((item) => (
                    <div
                      key={item}
                      className="group flex items-center gap-3 rounded-xl bg-yellow-50 border border-yellow-100 p-4 transition duration-300 hover:border-yellow-300 hover:bg-yellow-100/60 hover:-translate-y-0.5 hover:shadow-sm"
                    >
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-yellow-400 transition duration-300 group-hover:scale-110">
                        <ShieldCheck size={18} className="text-white" />
                      </div>

                      <span className="font-medium text-gray-800">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Buttons */}

                <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-4">
                  <button className="w-full sm:w-auto inline-flex items-center gap-2 rounded-lg bg-yellow-400 px-6 py-3 font-semibold text-gray-900 shadow-sm transition duration-300 hover:bg-yellow-500 hover:shadow-lg hover:shadow-yellow-400/30 hover:-translate-y-0.5 cursor-pointer">
                    <PhoneCall size={18} />
                    Book Consultation
                  </button>  

                  <button className="w-full sm:w-auto inline-flex items-center gap-2 rounded-lg group inline-flex items-center gap-2 rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-800 transition duration-300 hover:bg-gray-100 hover:border-gray-400 hover:-translate-y-0.5 cursor-pointer">
                    Explore Plans
                    <ArrowRight
                      size={18}
                      className="transition duration-300 group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
