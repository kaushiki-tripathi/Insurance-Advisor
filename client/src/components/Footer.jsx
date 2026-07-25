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
    <footer className="bg-[#1A1A1A] text-white mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}

          <div className="mr-">
            <h2 className="text-3xl font-bold text-yellow-400">
              Akhilesh Kumar Tripathi
            </h2>
            <p className="mt-2 text-sm font-normal">ZM Club Member</p>

            <p className="mt-2 text-lg font-medium">LIC Insurance Advisor</p>

            <p className="mt-5 text-gray-400 leading-7">
              Helping families secure their financial future with trusted LIC
              guidance, personalized insurance solutions, and lifelong support.
            </p>

            <div className="flex gap-4 mt-8">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-slate-800 hover:bg-yellow-400 hover:text-black transition duration-300"
              >
                <FaLinkedinIn size={18} />
              </a>

              <a
                href="mailto:tripathi.licagent@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-slate-800 hover:bg-yellow-400 hover:text-black transition duration-300"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}

          <div className="ml-15">
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>

            <ul className="space-y-4">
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
            <h3 className="text-xl font-semibold mb-6">Insurance Plans</h3>

            <ul className="space-y-4">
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

          <div>
            <h3 className="text-xl font-semibold mb-6">Contact</h3>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <Phone className="text-yellow-400 mt-1" size={18} />

                <a
                  href="tel:+919451546601"
                  className="text-gray-400 hover:text-yellow-400 transition"
                >
                  +91 9451546601
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="text-yellow-400 mt-1" size={18} />

                <a
                  href="mailto:tripathi.licagent@gmail.com"
                  className="text-gray-400 hover:text-yellow-400 transition"
                >
                  tripathi.licagent@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="text-yellow-400 mt-1" size={18} />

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

        <div className="border-t border-gray-600 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="text-gray-500 text-sm">
            © 2026 Akhilesh Kumar Tripathi. All Rights Reserved.
          </p>

          <div className="flex gap-6">
            <Link
              to="/privacy"
              className="text-gray-500 hover:text-yellow-400 text-sm transition"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="text-gray-500 hover:text-yellow-400 text-sm transition"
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
