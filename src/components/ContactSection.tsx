import React from "react";

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Get in Touch</h2>
          <p className="text-gray-600 mt-2">
            We'd love to hear from you! Send us a message or visit our office.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <form>
              <div className="mb-4">
                <label
                  htmlFor="name"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Your Name"
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Your Email"
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="message"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Your Message"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div>
            <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
              <h3 className="text-xl font-bold text-gray-800">Contact Info</h3>
              <p className="text-gray-600 mt-2">
                Reach us through the following details.
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center space-x-2">
                  <span className="text-blue-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M10 2a6 6 0 100 12 6 6 0 000-12zM2 10a8 8 0 1116 0A8 8 0 012 10zm9 3H9v2h2v-2zm-2-8h2v6H9V5z" />
                    </svg>
                  </span>
                  <span>+1 123 456 7890</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-blue-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M2.003 5.884l8 4.8a1 1 0 001.003 0l8-4.8a1 1 0 00.5-.866V5a1 1 0 00-.5-.866l-8-4.8a1 1 0 00-1.006 0l-8 4.8A1 1 0 002 5v.018a1 1 0 00.003.866zM11 10.882l7.928-4.758A1 1 0 0020 5.018V15a1 1 0 01-1 1H5a1 1 0 01-1-1V5.018a1 1 0 011.072-.132L11 10.882z" />
                    </svg>
                  </span>
                  <span>info@brightpath.com</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-blue-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M17.414 3H2.586A1.586 1.586 0 001 4.586v10.828A1.586 1.586 0 002.586 17h14.828A1.586 1.586 0 0019 15.414V4.586A1.586 1.586 0 0017.414 3zM4 8h4v4H4V8zm6 4h4v-4h-4v4z" />
                    </svg>
                  </span>
                  <span>123 BrightPath St, Horizon City</span>
                </li>
              </ul>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-300 h-48 rounded-lg flex items-center justify-center">
              <span className="text-gray-600">Map Placeholder</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
