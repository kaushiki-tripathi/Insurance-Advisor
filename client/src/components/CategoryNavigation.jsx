import { useState } from "react";
import {
  PiggyBank,
  HeartHandshake,
  Wallet,
  ShieldCheck,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  Car,
} from "lucide-react";

const categories = [
  {
    id: "endowment",
    icon: PiggyBank,
    title: "Endowment Plans",
    description: "Savings with life protection",
    totalPlans: 11,
  },
  {
    id: "whole-life",
    icon: HeartHandshake,
    title: "Whole Life Plans",
    description: "Lifetime financial security",
    totalPlans: 3,
  },
  {
    id: "money-back",
    icon: Wallet,
    title: "Money Back Plans",
    description: "Periodic returns with insurance",
    totalPlans: 5,
  },
  {
    id: "term",
    icon: ShieldCheck,
    title: "Term Assurance Plans",
    description: "Pure life protection",
    totalPlans: 8,
  },
  {
    id: "riders",
    icon: Car,
    title: "Rider Plans",
    description: "Additional coverage options",
    totalPlans: 7,
  },
  {
    id: "pension",
    icon: Briefcase,
    title: "Pension Plans",
    description: "Retirement planning solutions",
    totalPlans: 5,
  },
];

function CategoryNavigation() {
  const [selectedCategory, setSelectedCategory] = useState("endowment");

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        
        {/* Cards */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = selectedCategory === category.id;

            return (
              <div
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`group cursor-pointer rounded-3xl border p-8 transition-all duration-300
                  
                  ${
                    isActive
                      ? "border-yellow-400 bg-yellow-50 shadow-xl shadow-yellow-100"
                      : "border-gray-200 bg-white shadow-sm hover:-translate-y-2 hover:border-yellow-300 hover:shadow-xl"
                  }
                `}
              >
                {/* Icon */}

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300
                  
                  ${
                    isActive ? "bg-yellow-400" : "bg-yellow-100"
                  }`}
                >
                  <Icon
                    size={30}
                    className={`transition-all duration-300
                      
                      ${
                        isActive
                          ? "text-white scale-110"
                          : "text-yellow-500 group-hover:scale-110"
                      }`}
                  />
                </div>

                {/* Title */}

                <h3 className="mt-7 text-2xl font-bold text-gray-900">
                  {category.title}
                </h3>

                {/* Badge */}

                <div className="mt-3 inline-flex rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700">
                  {category.totalPlans} Plans Available
                </div>

                {/* Description */}

                <p className="mt-5 leading-7 text-gray-600">
                  {category.description}
                </p>

                {/* Divider */}

                <div className="my-6 h-px bg-gray-200"></div>

                {/* Footer */}

                <div className="flex items-center justify-between">
                  {isActive ? (
                    <>
                      <span className="inline-flex items-center gap-2 font-semibold text-green-600">
                        <CheckCircle2 size={18} />
                        Currently Viewing
                      </span>

                      <ArrowRight
                        size={18}
                        className="text-yellow-500"
                      />
                    </>
                  ) : (
                    <>
                      <span className="font-semibold text-yellow-500 transition-colors duration-300 group-hover:text-yellow-600">
                        Explore Category
                      </span>

                      <ArrowRight
                        size={18}
                        className="text-yellow-500 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CategoryNavigation;