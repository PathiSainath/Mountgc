import React, { useState } from "react";
import { Video, Phone, MessageCircle, Info } from "lucide-react";
import gifVideo from "../Assets/gif.mp4";

const ResearchPaper = () => {
  const [currency, setCurrency] = useState("INR");
  const [coAuthors, setCoAuthors] = useState("0");

  const currencyOptions = [
    "INR", "USD", "CAD", "EUR", "GBP", "AUD", "BMD", "CHF", "BND", "BSD", "BZD", "BWP"
  ];
  const coAuthorOptions = ["0", "1", "2", "3", "4", "5"];

  return (
    <div className="bg-gradient-to-b from-yellow-50 to-white min-h-screen px-6 py-12">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4 text-gray-900 leading-snug">
            RESEARCH PAPER DRAFTING & PUBLISHING HELP
          </h1>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Publishing credible research papers with your name on them can help boost your profile!
            Extremely crucial for MS/PhD and O-1/EB-1 visa applicants.
          </p>

          <p className="text-lg font-semibold mb-2">Includes:</p>

          <div className="flex items-center gap-8 mb-8 flex-wrap">
            <div className="flex flex-col items-center">
              <Video size={40} className="text-yellow-500 mb-2" />
              <p className="text-sm text-gray-700">Video call</p>
            </div>

            <div className="flex flex-col items-center">
              <Phone size={40} className="text-yellow-500 mb-2" />
              <p className="text-sm text-gray-700">Audio call</p>
            </div>

            <div className="flex flex-col items-center">
              <MessageCircle size={40} className="text-green-500 mb-2" />
              <p className="text-sm text-gray-700">Text Support</p>
            </div>
          </div>

          {/* WhatsApp Session Section */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white border border-yellow-400 rounded-lg p-4 shadow-sm">
            <button className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-5 py-2 rounded transition w-full sm:w-auto">
              Free 5 Minute WhatsApp Session
            </button>
            <p className="text-gray-600 text-sm text-center sm:text-left">
              Have questions about this service? Let's chat.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE VIDEO */}
        <div className="flex justify-center">
          <video
            src={gifVideo}
            autoPlay
            loop
            muted
            playsInline
            className="rounded-xl shadow-md w-full max-w-md h-auto object-cover"
          />
        </div>
      </div>

      {/* About Service Section */}
      <div className="max-w-7xl mx-auto mt-16 grid lg:grid-cols-2 gap-12">
        {/* LEFT SIDE CONTENT */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center lg:text-left">
            About Service
          </h2>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Advantages of research papers
          </h3>
          <p className="text-gray-600 mb-6">
            Unlock a world of opportunities.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Admits from top universities worldwide!",
              "Increased chances of funding & assistantships.",
              "Amazing job offers in R&D with high pay-grade.",
              "Prominent way to cover resume gaps.",
              "Easier green card pathway (O-1/EB-1 Visa).",
              "Residency fast-track in UK & Australia.",
            ].map((item, i) => (
              <div
                key={i}
                className="border border-yellow-400 rounded-lg bg-white p-4 text-sm text-gray-700 shadow-sm hover:shadow-md transition"
              >
                {item}
              </div>
            ))}
          </div>

          {/* Highlight Box */}
          <div className="mt-8 bg-yellow-100 border border-yellow-400 rounded-xl p-6 text-center">
            <h3 className="font-semibold text-lg mb-2">
              High-Impact Research Publications
            </h3>
            <p className="text-gray-700">
              The research work under this program is guaranteed to be published in
              <strong> IEEE, Springer, Elsevier, or Taylor & Francis.</strong>
            </p>
          </div>
        </div>

        {/* RIGHT SIDE START NOW FORM */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 w-full max-w-md mx-auto">
          <h2 className="text-xl font-semibold mb-5 text-center text-gray-800">
            Start Now
          </h2>

          <div className="space-y-4 text-gray-700">
            <div className="flex justify-between">
              <span className="font-medium">Services:</span>
              <span>Research Paper Drafting & Publishing Help</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-medium">Duration:</span>
              <span className="flex items-center gap-1">
                3–4 weeks <Info size={14} className="text-gray-500" />
              </span>
            </div>

            {/* Currency Dropdown */}
            <div className="flex justify-between items-center">
              <span className="font-medium">Currency:</span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                {currencyOptions.map((curr) => (
                  <option key={curr} value={curr}>
                    {curr}
                  </option>
                ))}
              </select>
            </div>

            {/* Co-Authors Dropdown */}
            <div className="flex justify-between items-center">
              <span className="font-medium">Co-Authors:</span>
              <select
                value={coAuthors}
                onChange={(e) => setCoAuthors(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                {coAuthorOptions.map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>

            {/* Amount Section */}
            <div className="flex justify-between items-center">
              <span className="font-medium">Actual Amount:</span>
              <span className="line-through text-gray-400">INR 79,891.00</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-medium">Amount:</span>
              <span className="text-red-600 font-semibold text-lg">
                INR 63,912.62
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-medium">You Save:</span>
              <span className="text-green-600">
                INR 15,978.38 <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded">20% off</span>
              </span>
            </div>

            <p className="text-blue-600 text-sm mt-3 text-center cursor-pointer hover:underline">
              Do you want to join or create a research group?
            </p>

            <button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-full transition mt-3">
              Log In To Pay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResearchPaper;
