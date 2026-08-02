import { Phone, Mail, MapPin, Send } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

function ContactSection() {
  return (
    <section id="contact-details" className="bg-gray-50 py-8 md:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
          {/* Header */}

          <div className="bg-gray-900 px-6 py-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Contact Information
            </h2>

            <p className="mt-4 mx-auto max-w-3xl text-gray-300 leading-8">
              Have questions about LIC plans? Reach out through any of the
              following channels or submit the consultation form. I'll be happy
              to assist you.
            </p>
          </div>

          {/* Body */}

          <div className="grid gap-12 lg:grid-cols-2 p-6 md:p-10 lg:p-14">
            {/* LEFT */}

            <div>
              <h3 className="text-2xl font-bold text-gray-900">Get in Touch</h3>

              <p className="mt-3 text-gray-600 leading-7">
                Choose the contact method that works best for you.
              </p>

              <div className="mt-8 space-y-5">
                {/* Phone */}

                <a
                  href="tel:+919451546601"
                  className="group flex cursor-pointer items-center gap-5 rounded-2xl border border-gray-200 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:bg-yellow-50/40 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100">
                    <Phone className="text-yellow-500 transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Mobile Number</p>

                    <p className="font-semibold text-gray-900 transition-colors duration-300 group-hover:text-yellow-500">
                      +91 9451546601
                    </p>
                  </div>
                </a>

                {/* Email */}

                <a
                  href="mailto:tripathi.licagent@email.com"
                  className="group flex cursor-pointer items-center gap-5 rounded-2xl border border-gray-200 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:bg-yellow-50/40 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100">
                    <Mail className="text-yellow-500 transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Email Address</p>

                    <p className="break-all font-semibold text-gray-900 transition-colors duration-300 group-hover:text-yellow-500">
                      tripathi.licagent@email.com
                    </p>
                  </div>
                </a>

                {/* Address */}

                <a
                  href="https://maps.google.com/?q=Kanpur,Uttar+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex cursor-pointer items-center gap-5 rounded-2xl border border-gray-200 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:bg-yellow-50/40 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100">
                    <MapPin className="text-yellow-500 transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Office Address</p>

                    <p className="font-semibold text-gray-900 transition-colors duration-300 group-hover:text-yellow-500">
                      Kanpur, Uttar Pradesh
                    </p>
                  </div>
                </a>

                {/* LinkedIn */}

                <a
                  href="https://www.linkedin.com/in/akhilesh-tripathi-6b1ab1159"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex cursor-pointer items-center gap-5 rounded-2xl border border-gray-200 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:bg-yellow-50/40 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100">
                    <FaLinkedin className="text-2xl text-yellow-500 transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">LinkedIn</p>

                    <p className="break-all font-semibold text-gray-900 transition-colors duration-300 group-hover:text-yellow-500">
                      linkedin.com/in/akhilesh-tripathi-6b1ab1159
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* RIGHT */}

            <div>
              <div className="rounded-3xl border border-gray-200 bg-gray-50 p-8">
                <h3 className="text-2xl font-bold text-gray-900">
                  Book Free Consultation
                </h3>

                <p className="mt-3 text-gray-600">
                  Fill in your details and I'll contact you shortly.
                </p>

                <form className="mt-8 space-y-5">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 outline-none transition focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100"
                  />

                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 outline-none transition focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100"
                  />

                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 outline-none transition focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100"
                  />

                  <textarea
                    rows={5}
                    placeholder="How can I help you?"
                    className="w-full resize-none rounded-xl border border-gray-300 bg-white px-5 py-4 outline-none transition focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100"
                  />

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-yellow-400 px-6 py-4 font-semibold text-gray-900 transition-all duration-300 hover:-translate-y-1 hover:bg-yellow-500 hover:shadow-xl hover:shadow-yellow-300/30 cursor-pointer"
                  >
                    <Send size={18} />
                    Request a Consultation
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
