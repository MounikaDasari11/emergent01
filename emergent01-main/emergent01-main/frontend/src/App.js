import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ImageCarousel from "./components/ImageCarousel";
import HighlightsSection from "./components/HighlightsSection";
import AboutSection from "./components/AboutSection";
import OurSpecialists from "./components/OurSpecialists";
import ServicesSection from "./components/ServicesSection";
import BranchesSection from "./components/BranchesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CorporateWellnessSection from "./components/CorporateWellnessSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { Toaster } from "./components/ui/toaster";

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main>
        <HeroSection />
        <ImageCarousel />
        <HighlightsSection />
        <AboutSection />
        <OurSpecialists />
        <ServicesSection />
        <BranchesSection />
        <TestimonialsSection />
        <CorporateWellnessSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
      
      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;