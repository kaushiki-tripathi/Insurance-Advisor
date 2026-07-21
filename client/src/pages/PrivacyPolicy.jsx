function PrivacyPolicy() {
  return (
    <section className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-yellow-500 font-semibold uppercase tracking-widest">
            Legal
          </p>

          <h1 className="text-5xl font-bold text-gray-900 mt-4">
            Privacy Policy
          </h1>

          <p className="text-gray-500 mt-4">
            Last Updated: July 21, 2026
          </p>
        </div>

        {/* Main Content Box */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-10 md:p-12 text-gray-700 leading-8 space-y-10">

          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Introduction
            </h2>

            <p>
              Welcome to the official website of <strong>Akhilesh Kumar Tripathi</strong>,
              LIC Insurance Advisor. Your privacy is important to us. This
              Privacy Policy explains how we collect, use, store, and protect
              your personal information when you visit our website or contact
              us for insurance-related services.
            </p>
          </section>

          {/* Information We Collect */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. Information We Collect
            </h2>

            <p className="mb-4">
              We may collect the following information when you interact with
              our website:
            </p>

            <ul className="list-disc pl-6 space-y-2">
              <li>Full Name</li>
              <li>Email Address</li>
              <li>Phone Number</li>
              <li>City or State</li>
              <li>Information submitted through enquiry forms</li>
            </ul>
          </section>

          {/* Use of Information */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. How We Use Your Information
            </h2>

            <p>
              The information collected is used to provide insurance
              consultation, recommend suitable LIC plans, respond to enquiries,
              improve customer support, and communicate important service
              updates.
            </p>
          </section>

          {/* Data Security */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Data Protection
            </h2>

            <p>
              We implement reasonable security measures to safeguard your
              personal information. Although we strive to protect your data,
              no online transmission or storage system can be guaranteed to be
              100% secure.
            </p>
          </section>

          {/* Third Party */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. Third-Party Services
            </h2>

            <p>
              Our website may contain links to third-party websites, including
              LIC of India. We are not responsible for the privacy practices or
              content of those external websites.
            </p>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              6. Cookies
            </h2>

            <p>
              Cookies may be used to improve website performance, analyze user
              behavior, and enhance your browsing experience. You may disable
              cookies through your browser settings if preferred.
            </p>
          </section>

          {/* Rights */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              7. Your Rights
            </h2>

            <p>
              You have the right to request access to your personal
              information, request corrections, or ask for deletion of your
              data wherever applicable.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              8. Contact Us
            </h2>

            <p className="mb-6">
              If you have any questions regarding this Privacy Policy, please
              feel free to contact us.
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 space-y-3">

              <p>
                <strong>Advisor:</strong> Akhilesh Kumar Tripathi
              </p>

              <p>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:tripathi.licagent@gmail.com"
                  className="text-yellow-600 hover:underline"
                >
                  tripathi.licagent@gmail.com
                </a>
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                <a
                  href="tel:+919451546601"
                  className="text-yellow-600 hover:underline"
                >
                  +91 9451546601
                </a>
              </p>

              <p>
                <strong>Location:</strong> Kanpur, Uttar Pradesh
              </p>

            </div>
          </section>

        </div>

      </div>
    </section>
  );
}

export default PrivacyPolicy;