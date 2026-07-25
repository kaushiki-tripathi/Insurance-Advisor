import { Check } from "lucide-react";

const PlanCard = ({ plan }) => {
  const Icon = plan.icon;

  return (
    <article className="group relative h-[400px] cursor-pointer overflow-hidden rounded-[32px] border border-gray-200 bg-white shadow-sm transition-all duration-500 hover:bg-[#2a2a2a] hover:shadow-2xl">
      {/* ---------------- NORMAL CARD ---------------- */}
      <div
        className="
          absolute inset-0
          flex flex-col
          p-10
          transition-all
          duration-500
          group-hover:opacity-0
        "
      >
        <div
          className="
            mb-8
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-3xl
            bg-gray-100
          "
        >
          <Icon className="h-8 w-10 text-yellow-500" />
        </div>

        <h3 className="mb-4 font-serif text-2xl font-semibold">{plan.title}</h3>

        <p className="text-gray-500 leading-7">{plan.description}</p>

        <div className="mt-auto">
          <button className="w-full rounded-full bg-black py-5 font-semibold text-white font-medium">
            Know More →
          </button>
        </div>
      </div>

      {/* ---------------- HOVER CARD ---------------- */}
      <div
        className="
          absolute inset-0
          flex flex-col
          p-10
          opacity-0
          transition-all
          duration-500
          group-hover:opacity-100
        "
      >
        <div className="mb-8 flex items-center gap-4">
          <div
            className="
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              bg-yellow-400 cursor-pointer
            "
          >
            <Icon className="h-8 w-8 text-black" />
          </div>

          <h3 className="font-serif text-2xl font-semibold text-yellow-400">
            {plan.title}
          </h3>
        </div>

        <div className="space-y-5">
          {plan.highlights.map((item, index) => (
            <div key={index} className="flex items-center gap-4 text-white">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-yellow-500">
                <Check className="h-5 w-4 text-black font-extrabold" />
              </div>

              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto">
          <button className="w-full rounded-full border border-yellow-400 py-5 font-semibold text-yellow-400 transition hover:bg-yellow-400 hover:text-black cursor-pointer">
            Know More →
          </button>
        </div>
      </div>
    </article>
  );
};

export default PlanCard;
