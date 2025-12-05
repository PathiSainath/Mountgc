import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import SubNavbar from "./Components/SubNavbar";
import Services from "./Components/Services";
import BookCounseling from "./Components/BookCounseling";
import ResearchPaper from "./Components/ResearchPaper";
import VisaApplication from "./Components/VisaApplication";
import Footer from "./Components/Footer";
import SignIn from "./Components/SignIn";   
import SignUp from "./Components/SignUp";   
import "./App.css";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* ✅ Top Navbars */}
        <Navbar />
        <SubNavbar />

        {/* ✅ Main Content */}
        <div className="flex-grow">
          <Routes>
            {/* ✅ Home Page */}
            <Route
              path="/"
              element={
                <div className="text-center py-20 px-4">
                  <h1 className="text-4xl font-bold text-gray-900 mb-4">
                    Your Gateway To Global Success
                  </h1>
                  <p className="text-2xl text-gray-700 max-w-2xl mx-auto">
                    Join students and professionals on their journey to study, work, and immigrate abroad.
                  </p>
                </div>
              }
            />

            {/* ✅ Service Pages */}
            <Route path="/services" element={<Services />} />
            <Route path="/book-counseling" element={<BookCounseling />} />
            <Route path="/research-paper" element={<ResearchPaper />} />
            <Route path="/visa-application" element={<VisaApplication />} />

            {/* ✅ Auth Pages */}
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </div>

        {/* ✅ Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
