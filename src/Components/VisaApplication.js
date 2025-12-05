import React, { useState } from "react";
import { Info, Sparkles } from "lucide-react";

const VisaApplication = () => {
  const [selectedCountry, setSelectedCountry] = useState("USA");

  const countries = [
    { name: "USA", flag: "https://flagcdn.com/us.svg" },
    { name: "Canada", flag: "https://flagcdn.com/ca.svg" },
    { name: "UK", flag: "https://flagcdn.com/gb.svg" },
  ];

  return (
    <div className="bg-gradient-to-b from-yellow-50 to-white min-h-screen px-4 md:px-16 py-10">
      {/* Header */}
      <h1 className="text-center text-3xl font-bold text-gray-900 mb-2">
        About Service
      </h1>
      <div className="w-24 h-1 bg-yellow-400 mx-auto mb-10 rounded"></div>

      {/* Content Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* LEFT SIDE */}
        <div>
          {/* Country Tabs */}
          <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-6">
            {countries.map((country) => (
              <button
                key={country.name}
                onClick={() => setSelectedCountry(country.name)}
                className={`flex items-center gap-2 border rounded-md px-4 py-2 text-sm font-medium transition-all ${
                  selectedCountry === country.name
                    ? "bg-black text-white border-black"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                }`}
              >
                <img
                  src={country.flag}
                  alt={country.name}
                  className="w-5 h-5 object-cover"
                />
                {country.name}
              </button>
            ))}
          </div>

          {/* Visa Types */}
          <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
            <p className="font-semibold mb-4 text-gray-800">
              This service is valid for the following visa types:
            </p>

            {/* Visa Categories */}
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-medium text-gray-700 mb-2">Student Visas:</p>
                <div className="flex flex-wrap gap-2">
                  {["F-1", "F-2", "J-1", "J-2", "M-1", "M-2"].map((visa) => (
                    <span
                      key={visa}
                      className="border border-yellow-400 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full"
                    >
                      {visa}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-medium text-gray-700 mb-2">Work Visas:</p>
                <div className="flex flex-wrap gap-2">
                  {["H-4", "H-1B", "L-1A", "L-2"].map((visa) => (
                    <span
                      key={visa}
                      className="border border-yellow-400 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full"
                    >
                      {visa}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-medium text-gray-700 mb-2">
                  Business & Tourism:
                </p>
                <div className="flex flex-wrap gap-2">
                  {["B1", "B2"].map((visa) => (
                    <span
                      key={visa}
                      className="border border-yellow-400 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full"
                    >
                      {visa}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-medium text-gray-700 mb-2">Others:</p>
                <div className="flex flex-wrap gap-2">
                  {["K", "U", "O", "C1-D"].map((visa) => (
                    <span
                      key={visa}
                      className="border border-yellow-400 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full"
                    >
                      {visa}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Appointments Section */}
          <div className="mt-8 bg-gray-900 text-white rounded-lg border-2 border-yellow-400 p-5 relative shadow-md">
            <div className="absolute -top-6 left-5 bg-white border border-yellow-400 w-12 h-12 rounded-full flex items-center justify-center">
              <span className="text-yellow-500 text-xl">⏱</span>
            </div>
            <div className="mt-6">
              <h2 className="font-semibold mb-2 text-lg">Quick Appointments</h2>
              <p className="text-gray-200 text-sm leading-relaxed">
                Leverage the best-in-class 24/7 visa monitoring and faster
                appointment booking without any effort needed on your end.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - PRICING CARD */}
        <div>
          <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-200 sticky top-20">
            <h2 className="text-xl font-semibold text-center mb-4">
              Start Now
            </h2>

            <div className="space-y-3 text-gray-700 text-sm">
              <p>
                <strong>Services:</strong> Visa Application Help
              </p>
              <p>
                <strong>Duration:</strong> 1–2 months{" "}
                <Info className="inline text-gray-500" size={14} />
              </p>

              <div>
                <p className="font-medium">Currency:</p>
                <select className="border border-gray-300 rounded-md px-3 py-2 w-full mt-1">
                  <option>INR</option>
                  <option>USD</option>
                  <option>EUR</option>
                </select>
              </div>

              <div>
                <p className="font-medium">Dependents:</p>
                <select className="border border-gray-300 rounded-md px-3 py-2 w-full mt-1">
                  <option>0</option>
                  <option>1</option>
                  <option>2</option>
                </select>
              </div>

              <div>
                <p className="font-medium">Mocks:</p>
                <select className="border border-gray-300 rounded-md px-3 py-2 w-full mt-1">
                  <option>1</option>
                  <option>2</option>
                </select>
              </div>

              {/* Visa Guarantee */}
              <div className="bg-gradient-to-r from-yellow-400 to-yellow-200 rounded-md p-2 text-center font-semibold text-sm mt-3">
                <Sparkles className="inline mr-2 text-gray-800" size={14} />
                Visa Guarantee Included
              </div>

              {/* Amounts */}
              <div className="mt-5 text-sm">
                <p className="text-gray-400 line-through">
                  Actual Amount: ₹66,305.00
                </p>
                <p className="text-red-600 font-bold text-lg">
                  Amount: ₹53,115.67
                </p>
                <p className="text-green-600 font-medium">
                  You Save: ₹13,279.33{" "}
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded ml-1">
                    20% off
                  </span>
                </p>
              </div>

              {/* Payment Button */}
              <button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2.5 rounded-lg mt-4 transition">
                Log In To Pay
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisaApplication;
