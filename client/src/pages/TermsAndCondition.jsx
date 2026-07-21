function TermsAndCondition() {
  return (
    <section className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-yellow-500 font-semibold uppercase tracking-widest">
            Legal
          </p>

          <h1 className="text-5xl font-bold text-gray-900 mt-4">
            Terms & Conditions
          </h1>

          <p className="text-gray-500 mt-4">
            Last Updated: July 21, 2026
          </p>
        </div>

        {/* Main Content Box */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-10 md:p-12 text-gray-700 leading-8 space-y-10">

          {/* Acceptance */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Acceptance of Terms
            </h2>

            <p>
              By accessing and using this website, you agree to comply with
              these Terms & Conditions. If you do not agree with any part of
              these terms, please discontinue the use of this website.
            </p>
          </section>

          {/* Services */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. Services Offered
            </h2>

            <p>
              This website provides information about LIC insurance products,
              financial planning, and consultation services. The information
              shared is for general guidance and should not be considered legal
              or financial advice.
            </p>
          </section>

          {/* User Responsibilities */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. User Responsibilities
            </h2>

            <p className="mb-4">
              By using this website, you agree to:
            </p>

            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate information when contacting us.</li>
              <li>Use the website only for lawful purposes.</li>
              <li>Not misuse, damage, or attempt unauthorized access to the website.</li>
              <li>Respect all applicable laws and regulations.</li>
            </ul>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Intellectual Property
            </h2>

            <p>
              All content on this website, including text, graphics, logos,
              images, and design elements, is the property of Akhilesh Kumar
              Tripathi unless otherwise stated. Unauthorized copying,
              reproduction, or distribution is prohibited.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. Limitation of Liability
            </h2>

            <p>
              We strive to keep the information on this website accurate and
              up to date. However, we do not guarantee its completeness or
              accuracy. We shall not be held liable for any direct or indirect
              losses arising from the use of this website.
            </p>
          </section>

          {/* Third Party Links */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              6. Third-Party Links
            </h2>

            <p>
              Our website may contain links to third-party websites such as LIC
              of India. These websites have their own terms and privacy
              policies, and we are not responsible for their content or
              practices.
            </p>
          </section>

          {/* Changes */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              7. Changes to These Terms
            </h2>

            <p>
              We reserve the right to modify these Terms & Conditions at any
              time without prior notice. Continued use of this website after
              updates indicates your acceptance of the revised terms.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              8. Contact Information
            </h2>

            <p className="mb-6">
              If you have any questions regarding these Terms & Conditions,
              please contact us using the information below.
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
                  +91 94515 46601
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

export default TermsAndCondition;