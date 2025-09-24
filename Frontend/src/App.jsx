import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

// Layout
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

// Pages
import Login from "./pages/Login";
import Details from "./pages/Details";
import ForgotPassword from "./pages/ForgotPassword";
import Signup from "./pages/Signup";
import VerifyCode from "./pages/VerifyCode";
import LandingPage from "./pages/Landingpage";
import CreatorForm from "./components/auth/CreatorForm";


import "./components/layout/Section.css";

function App() {
  const [creatorData, setCreatorData] = useState(null);

  // Handle form submit and store profile data
  const handleFormSubmit = (data) => {
    setCreatorData({
      ...data,
      gallery: [
        "https://via.placeholder.com/300x200?text=Portfolio+1",
        "https://via.placeholder.com/300x200?text=Portfolio+2",
        "https://via.placeholder.com/300x200?text=Portfolio+3",
      ],
      packages: [
        { name: "Basic Package", price: "$50" },
        { name: "Standard Package", price: "$100" },
        { name: "Premium Package", price: "$200" },
      ],
      reviews: [
        { user: "John Doe", comment: "Amazing work, very professional!" },
        { user: "Sarah Lee", comment: "Loved the photoshoot experience." },
      ],
    });
  };

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/details" element={<Details />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-code" element={<VerifyCode />} />
        <Route path="/landing" element={<LandingPage />} />

        {/* Join as Creator → form */}
        <Route path="/creator-form" element={<CreatorForm onSubmit={handleFormSubmit} />} />

        {/* Layout wrapper */}
        <Route
          path="/*"
          element={
            <div className="min-h-screen bg-black w-full relative">
              <div className="bg"></div>
              <Navbar />
              <main className="relative min-h-[calc(100vh-70px)] w-screen">
                <Routes>
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/details" element={<Details />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/verify-code" element={<VerifyCode />} />
                  <Route path="/landing" element={<LandingPage />} />

                  {/* Join as Creator */}
                  <Route path="/join" element={<CreatorForm onSubmit={handleFormSubmit} />} />

                  {/* Profile Page after submission */}
                  <Route
                    path="/creator-profile"
                    element={
                      creatorData ? (
                        <Creator profile={creatorData} />
                      ) : (
                        <h1 className="p-6 text-white">No Creator Profile Found</h1>
                      )
                    }
                  />
                </Routes>
              </main>
              <Footer />
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
