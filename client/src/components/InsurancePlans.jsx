import PlanCard from "./PlanCard";
import { plans } from "../data/plans";

const InsurancePlans = () => {
  return (
    <section className="py-10 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-2xl sm:text-4xl font-bold text-center mb-2 sm:mb-3">Insurance Plans</h2>
        <p className="text-center text-gray-600 mb-6 sm:mb-10 text-xs sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Explore a wide range of LIC insurance plans designed to protect your loved ones while helping you build long-term wealth.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
          {plans.map((plan) => (
            <PlanCard key={plan.title} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default InsurancePlans;
