import { Check } from "lucide-react";

const PlanCard = ({ plan }) => {
  const Icon = plan.icon;

  return (
    <article className="group relative h-[210px] sm:h-[400px] cursor-pointer overflow-hidden rounded-xl sm:rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-500 hover:bg-[#2a2a2a] hover:shadow-2xl">
      {/* ---------------- NORMAL CARD ---------------- */}
      <div
        className="
          absolute inset-0
          flex flex-col
          p-2.5 sm:p-8
          transition-all
          duration-500
          group-hover:opacity-0
        "
      >
        <div
          className="
            mb-1.5 sm:mb-6
            flex
            h-8 sm:h-20
            w-8 sm:w-20
            items-center
            justify-center
            rounded-lg sm:rounded-3xl
            bg-gray-100
            shrink-0
          "
        >
          <Icon className="h-4 w-4 sm:h-8 sm:w-10 text-yellow-500" />
        </div>

        <h3 className="mb-1 sm:mb-4 font-serif text-xs sm:text-2xl font-semibold leading-tight line-clamp-1">{plan.title}</h3>

        <p className="text-gray-500 text-[10px] sm:text-base leading-tight sm:leading-7 line-clamp-2 sm:line-clamp-none">{plan.description}</p>

        <div className="mt-auto pt-1">
          <button className="w-full rounded-full bg-black py-1.5 sm:py-4 text-[10px] sm:text-base font-semibold text-white">
            Know More →
          </button>
        </div>
      </div>

      {/* ---------------- HOVER CARD ---------------- */}
      <div
        className="
          absolute inset-0
          flex flex-col
          p-2.5 sm:p-8
          opacity-0
          transition-all
          duration-500
          group-hover:opacity-100
        "
      >
        <div className="mb-1.5 sm:mb-6 flex items-center gap-1.5 sm:gap-4">
          <div
            className="
              flex
              h-7 sm:h-16
              w-7 sm:w-16
              items-center
              justify-center
              rounded-md sm:rounded-2xl
              bg-yellow-400 cursor-pointer
              shrink-0
            "
          >
            <Icon className="h-3.5 w-3.5 sm:h-8 sm:w-8 text-black" />
          </div>

          <h3 className="font-serif text-[11px] sm:text-2xl font-semibold text-yellow-400 leading-tight line-clamp-1">
            {plan.title}
          </h3>
        </div>

        <div className="space-y-1 sm:space-y-4">
          {plan.highlights.map((item, index) => (
            <div key={index} className="flex items-center gap-1.5 sm:gap-4 text-white text-[9.5px] sm:text-base">
              <div className="flex h-3.5 w-3.5 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-yellow-500 shrink-0">
                <Check className="h-2 w-2 sm:h-5 sm:w-4 text-black font-extrabold" />
              </div>

              <span className="leading-tight line-clamp-1">{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-1">
          <button className="w-full rounded-full border border-yellow-400 py-1.5 sm:py-4 text-[10px] sm:text-base font-semibold text-yellow-400 transition hover:bg-yellow-400 hover:text-black cursor-pointer">
            Know More →
          </button>
        </div>
      </div>
    </article>
  );
};

export default PlanCard;
