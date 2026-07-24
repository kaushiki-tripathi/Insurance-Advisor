import PlanCard from "./PlanCard";
import { plans } from "../data/plans";

const InsurancePlans = () => {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-4xl font-bold text-center mb-3">Insurance Plans</h2>
      <p className="text-center text-gray-600 mb-10 text-lg">
          Explore a wide range of LIC insurance plans designed to protect your loved ones while helping you build long-term wealth.
        </p>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default InsurancePlans;
