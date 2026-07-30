import { ArrowDown, PhoneCall } from "lucide-react";

function ContactHero() {
  return (
    <section className="bg-gray-50 py-8 md:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
          {/* Header */}

          <div className="bg-gray-900 px-6 py-8 text-center">
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-white">
              Let's Secure Your
              <br />
              <span className="text-yellow-400">Family's Future</span>
            </h2>

            <p className="mx-auto mt-6 max-w-4xl leading-8 text-gray-300 ">
              Whether you're planning for your family's financial security, your
              child's education, retirement planning, or wealth creation, I'm
              here to provide honest advice and personalized LIC solutions
              tailored to your goals.
            </p>
          </div>


          {/* Body */}

          <div className="px-6 py-10 md:px-10 lg:px-14 lg:py-14">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              {/* Left */}

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
                  Let's Start a Conversation
                </p>

                <h3 className="mt-4 text-3xl font-bold leading-tight text-gray-900">
                  Every Great Financial Plan
                  <br />
                  Begins With a Simple Conversation.
                </h3>

                <p className="mt-6 max-w-xl text-md leading-8 text-gray-600">
                  Whether you're looking for life insurance, child education
                  planning, retirement solutions, or wealth creation, I'll
                  personally help you choose the LIC policy that best fits your
                  financial goals.
                </p>

                <button className="mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-yellow-400 px-8 py-4 font-semibold text-gray-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-yellow-500 hover:shadow-xl hover:shadow-yellow-400/30 sm:w-auto">
                  <PhoneCall size={20} />
                  Book Free Consultation
                </button>
              </div>

              {/* Right */}

              <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-8 shadow-sm transition-all duration-300 hover:shadow-lg cursor-pointer">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-500">
                  How Our Consultation Works
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-yellow-400 transition-transform duration-300 group-hover:scale-150"></div>
                    <p className="leading-7 text-gray-700 font-medium">
                      Tell us about your financial goals
                    </p>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-yellow-400 transition-transform duration-300 group-hover:scale-150"></div>
                    <p className="leading-7 text-gray-700 font-medium">
                      Receive personalized LIC plan recommendations
                    </p>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-yellow-400 transition-transform duration-300 group-hover:scale-150"></div>
                    <p className="leading-7 text-gray-700 font-medium">
                      Get all your questions answered clearly
                    </p>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-yellow-400 transition-transform duration-300 group-hover:scale-150"></div>
                    <p className="leading-7 text-gray-700 font-medium">
                      Proceed only when you're completely confident
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-gray-300 pt-6 text-center">
                  <ArrowDown
                    size={22}
                    className="mx-auto animate-bounce text-gray-400"
                  />

                  <p className="mt-2 text-sm text-gray-500">
                    Scroll to Contact Details
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactHero;
