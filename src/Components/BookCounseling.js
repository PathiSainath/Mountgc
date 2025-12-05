import React, { useState } from "react";
import {
  Clock,
  Phone,
  Info,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

const BookCounseling = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  const dates = [
    { day: "Friday", date: "31 Oct" },
    { day: "Saturday", date: "01 Nov" },
    { day: "Monday", date: "03 Nov" },
    { day: "Tuesday", date: "04 Nov" },
    { day: "Wednesday", date: "05 Nov" },
    { day: "Thursday", date: "06 Nov" },
    { day: "Friday", date: "07 Nov" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      {/* Modal Container */}
      <div className="bg-white rounded-lg shadow-lg w-full max-w-5xl overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="flex justify-between items-center border-b px-6 py-4 bg-gray-50">
          <div className="flex items-center space-x-2">
            <div className="bg-yellow-400 rounded-full w-10 h-10 flex items-center justify-center font-bold text-gray-900">
              YG
            </div>
            <div>
              <h2 className="text-lg font-semibold">MountGC</h2>
              <p className="text-gray-600 text-sm">
                Schedule your appointment with us
              </p>
            </div>
          </div>
          <button
            onClick={() => window.history.back()}
            className="text-gray-500 hover:text-gray-800 transition"
          >
            <X size={22} />
          </button>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 divide-x">
          {/* Left Info Section */}
          <div className="p-6 space-y-3 text-sm text-gray-700">
            <p className="text-gray-800 mb-2 font-medium">
              MountGC would like to schedule an appointment with you! Pick a date
              and time
            </p>

            <select className="w-full border rounded-md px-3 py-2 focus:outline-none">
              <option>General</option>
              <option>Visa Assistance</option>
              <option>Profile Review</option>
              <option>University Shortlisting</option>
            </select>

            <select className="w-full border rounded-md px-3 py-2 focus:outline-none">
              <option>Bhavya Setia</option>
              <option>Other Counselors</option>
            </select>

            <select className="w-full border rounded-md px-3 py-2 focus:outline-none">
              <option>Asia, Calcutta (IST)</option>
              <option>America, New York (EST)</option>
            </select>

            <div className="flex items-center space-x-2 text-gray-600">
              <Clock size={16} />
              <p>30 Minutes</p>
            </div>

            <div className="flex items-center space-x-2 text-gray-600">
              <Phone size={16} />
              <p>This is an on-call session</p>
            </div>

            <div className="flex items-start space-x-2 text-gray-600">
              <Info size={16} />
              <p className="text-sm">
                You must join within 5 minutes of the slot time or you will need
                to reschedule it.
              </p>
            </div>
          </div>

          {/* Right Calendar Section */}
          <div className="p-6">
            <div className="flex justify-between items-center mb-3">
              <button className="text-gray-500 hover:text-gray-700 flex items-center space-x-1">
                <ChevronLeft size={18} />
                <span>Previous</span>
              </button>
              <button className="text-gray-500 hover:text-gray-700 flex items-center space-x-1">
                <span>Next</span>
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-3 gap-4">
              {dates.map((d) => (
                <div
                  key={d.date}
                  className="text-center border rounded-md p-3 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <p className="font-semibold">{d.day}</p>
                  <p className="text-sm text-gray-500 mb-2">{d.date}</p>
                  <button
                    onClick={() => setSelectedDate(d.date)}
                    className={`w-full py-2 rounded-md text-sm font-medium ${
                      selectedDate === d.date
                        ? "bg-blue-100 text-blue-600"
                        : "bg-white border hover:bg-gray-100"
                    }`}
                  >
                    04:30 PM
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* Animation */
const style = document.createElement("style");
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
.animate-fadeIn { animation: fadeIn 0.2s ease-out; }
`;
document.head.appendChild(style);

export default BookCounseling;