import { Phone, Mail, MapPin} from "lucide-react";

import { FaLinkedinIn } from "react-icons/fa";

import { Link } from "react-router-dom";

function Footer() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Plans", path: "/plans" },
    { name: "About", path: "/about" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms & Conditions", path: "/terms" },
  ];

  const plans = [
    "Term Insurance",
    "Child Plans",
    "Retirement Plans",
    "Tax Saving",
  ];

  return (
    <footer className="bg-[#1A1A1A] text-white mt-12 sm:mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
          {/* Brand */}

          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-xl sm:text-3xl font-bold text-yellow-400">
              Akhilesh Kumar Tripathi
            </h2>
            <p className="mt-1 text-xs sm:text-sm font-normal">ZM Club Member</p>

            <p className="mt-1 text-xs sm:text-lg font-medium text-gray-200">LIC Insurance Advisor</p>

            <p className="mt-3 sm:mt-5 text-gray-400 text-xs sm:text-base leading-relaxed sm:leading-7">
              Helping families secure their financial future with trusted LIC
              guidance, personalized insurance solutions, and lifelong support.
            </p>

            <div className="flex gap-3 sm:gap-4 mt-4 sm:mt-8">
              <a
                href="https://www.linkedin.com/in/akhilesh-tripathi-6b1ab1159"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 sm:p-3 rounded-full bg-slate-800 hover:bg-yellow-400 hover:text-black transition duration-300"
              >
                <FaLinkedinIn size={16} />
              </a>

              <a
                href="mailto:tripathi.licagent@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 sm:p-3 rounded-full bg-slate-800 hover:bg-yellow-400 hover:text-black transition duration-300"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-sm sm:text-xl font-semibold mb-3 sm:mb-6 text-yellow-400 lg:text-white">Quick Links</h3>

            <ul className="space-y-2 sm:space-y-4 text-xs sm:text-base">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-yellow-400 transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Insurance Plans */}

          <div>
            <h3 className="text-sm sm:text-xl font-semibold mb-3 sm:mb-6 text-yellow-400 lg:text-white">Insurance Plans</h3>

            <ul className="space-y-2 sm:space-y-4 text-xs sm:text-base">
              {plans.map((plan) => (
                <li
                  key={plan}
                  className="text-gray-400 hover:text-yellow-400 transition cursor-pointer"
                >
                  {plan}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}

          <div className="col-span-2 sm:col-span-1 lg:col-span-1">
            <h3 className="text-sm sm:text-xl font-semibold mb-3 sm:mb-6 text-yellow-400 lg:text-white">Contact</h3>

            <div className="space-y-3 sm:space-y-5 text-xs sm:text-base">
              <div className="flex items-start gap-2.5 sm:gap-3">
                <Phone className="text-yellow-400 mt-0.5 shrink-0" size={16} />

                <a
                  href="tel:+919451546601"
                  className="text-gray-400 hover:text-yellow-400 transition"
                >
                  +91 9451546601
                </a>
              </div>

              <div className="flex items-start gap-2.5 sm:gap-3">
                <Mail className="text-yellow-400 mt-0.5 shrink-0" size={16} />

                <a
                  href="mailto:tripathi.licagent@gmail.com"
                  className="text-gray-400 hover:text-yellow-400 transition truncate"
                >
                  tripathi.licagent@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-2.5 sm:gap-3">
                <MapPin className="text-yellow-400 mt-0.5 shrink-0" size={16} />

                <a
                  href="https://maps.google.com/?q=Kanpur,Uttar Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-yellow-400 transition"
                >
                  Kanpur, Uttar Pradesh
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 sm:mt-14 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-5 text-center sm:text-left">
          <p className="text-gray-500 text-xs sm:text-sm">
            © 2026 Akhilesh Kumar Tripathi. All Rights Reserved.
          </p>

          <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm">
            <Link
              to="/privacy"
              className="text-gray-500 hover:text-yellow-400 transition"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="text-gray-500 hover:text-yellow-400 transition"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
