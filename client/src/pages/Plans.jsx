import { useState } from "react";
import { plans } from "../data/plans";
import PlanCard from "../components/PlanCard";


function Plans() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Endowment",
    "Whole Life",
    "Money Back",
    "Term Assurance",
    "Pension",
  ];

  const filteredPlans =
    selectedCategory === "All"
      ? plans
      : plans.filter((plan) =>
          plan.title.toLowerCase().includes(selectedCategory.toLowerCase())
        );

  return (
    <main className="min-h-screen bg-gray-50 py-10 sm:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center rounded-full bg-yellow-100 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-yellow-800 mb-4">
            🛡️ LIC Insurance Plans Directory
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 leading-tight">
            Explore Comprehensive LIC Plans
          </h1>
          <p className="mt-3 sm:mt-5 text-sm sm:text-lg text-gray-600 leading-relaxed">
            Find the right life insurance coverage tailored to your family's needs, retirement goals, and long-term financial security.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-yellow-400 text-black shadow-md font-semibold"
                    : "bg-white text-gray-700 hover:bg-gray-200 border border-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Plans Grid - 2 per row on mobile */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
          {filteredPlans.map((plan) => (
            <PlanCard key={plan.title} plan={plan} />
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-14 sm:mt-20 bg-[#171717] text-white rounded-3xl p-6 sm:p-12 text-center max-w-4xl mx-auto shadow-xl">
          <h3 className="text-xl sm:text-3xl font-bold">
            Need Help Choosing the Right LIC Plan?
          </h3>
          <p className="mt-3 text-xs sm:text-base text-gray-400 max-w-xl mx-auto leading-relaxed">
            Get personalized plan calculations, maturity estimates, and expert guidance directly from a licensed LIC advisor.
          </p>
          <div className="mt-6">
            <a
              href="tel:+919451546601"
              className="inline-block bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-xl text-sm sm:text-base font-semibold transition duration-300"
            >
              Get Free Consultation
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Plans;