import { ShieldCheck, ArrowRight, PhoneCall } from "lucide-react";
import CategoryNavigation from "./CategoryNavigation";

function PlansHero() {
  return (
    <section className="bg-gray-50 py-8 md:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">

          {/* Header */}

          <div className="bg-gray-900 px-6 py-10 text-center">

            <h1 className="mx-auto mt-2 max-w-4xl text-4xl font-bold leading-tight text-white md:text-5xl">
              Explore LIC Insurance
              <br />
              <span className="text-yellow-400">
                Plans Category-wise
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-300">
              Browse our collection of LIC insurance plans organized by
              category. Compare different policy types and discover the
              solution that best fits your financial goals.
            </p>

          </div>

            <CategoryNavigation/>

        </div>
      </div>
    </section>
  );
}

export default PlansHero;