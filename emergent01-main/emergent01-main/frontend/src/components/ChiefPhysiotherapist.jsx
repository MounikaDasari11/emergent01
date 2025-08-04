import React from 'react';
import { Button } from '../components/ui/button';

const ChiefPhysiotherapistPage = () => {
  const handleBookConsultation = () => {
    // Mock booking functionality
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      alert('Redirecting to consultation booking... (This is a mock function)');
    }
  };

  const qualifications = [
    "Bachelor of Physiotherapy (B.P.T)",
    "Master of Physiotherapy (M.P.T) – Orthopedics specialization",
    "Fellowship in Osteopathy",
    "Diploma in Chiropractic (International Institution)"
  ];

  const certifications = [
    "Trigger Point Dry Needling",
    "Instrument-Assisted Soft Tissue Mobilization (IASTM)",
    "Kinesio Taping",
    "Manual Therapy",
    "Osteopathic Manipulative Techniques",
    "Chiropractic Adjustments"
  ];

  const achievements = [
    "Official physiotherapist for premier sports leagues and notable events",
    "Physician to national-level athletes, celebrities, and VIPs",
    "Recognized for outstanding results in challenging rehab cases (paralysis, spinal/back injuries, sports injuries)",
    "Consistently rated as a top physiotherapist in the region for over two decades"
  ];

  const expertiseAreas = [
    "Paralysis & Neurological Rehabilitation",
    "Spine, Neck, and Back Pain Management",
    "Frozen Shoulder & Joint Disorders",
    "Sports Injuries & Muscle Strain",
    "Arthritis & Chronic Pain",
    "Pediatric & Geriatric Physiotherapy",
    "Post-Surgical Recovery",
    "Advanced Chiropractic & Osteopathic Adjustments"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 mt-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About Our Founder & Chief Physiotherapist
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">
            Meet the visionary leader behind our award-winning care
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Professional Portrait */}
          <div className="text-center lg:text-left">
            <div className="relative inline-block">
              <div className="w-80 h-80 rounded-3xl overflow-hidden shadow-2xl mx-auto lg:mx-0">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcHJvZmVzc2lvbmFsfGVufDB8fHx8MTc1MzQ2NDIxN3ww&ixlib=rb-4.1.0&q=85"
                  alt="Chief Physiotherapist"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Experience Badge */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 lg:left-4 lg:translate-x-0 bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-3 rounded-full shadow-2xl">
                <span className="font-bold text-lg">22+ Years</span>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                Dr. Visakha Jasti
              </h2>
              <p className="text-xl text-blue-600 font-semibold mb-4">
                Founder & Chief Physiotherapist
              </p>
              <p className="text-lg text-slate-600 font-medium">
                Visakha Physiotherapy & Jasti Chiropractic Centre
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100 mb-8">
              <p className="text-xl text-slate-700 leading-relaxed font-light italic mb-6">
                "One of the most respected and trusted physiotherapists, with over 22 years of clinical leadership treating complex musculoskeletal, neurological, and sports-related conditions."
              </p>
              
              <p className="text-lg text-slate-600 leading-relaxed">
                With a unique patient-centered approach and advanced manual therapy techniques, Dr. Jasti has successfully treated thousands of patients, including high-profile athletes, public figures, and individuals with complex rehabilitation needs. Her expertise combines modern physiotherapy with classical osteopathy and chiropractic care for truly personalized treatment.
              </p>
            </div>

            <Button 
              onClick={handleBookConsultation}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              Book a Consultation with the Chief Physiotherapist
            </Button>
          </div>
        </div>
      </div>

      {/* Educational Qualifications */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                🎓 Educational Qualifications
              </h2>
              <p className="text-xl text-slate-600">
                Advanced degrees and specialized training from prestigious institutions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {qualifications.map((qualification, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 border border-blue-100 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                      <span className="text-white text-xl">🎓</span>
                    </div>
                    <p className="text-slate-700 font-medium leading-relaxed">
                      {qualification}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Certifications & Advanced Training */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                🛠️ Certifications & Advanced Training
              </h2>
              <p className="text-xl text-slate-600">
                Specialized expertise in cutting-edge therapeutic techniques
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((certification, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-blue-100"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <span className="text-white text-2xl">🛠️</span>
                    </div>
                    <p className="text-slate-700 font-medium leading-relaxed">
                      {certification}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Achievements & Recognition */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                🏆 Achievements & Recognition
              </h2>
              <p className="text-xl text-blue-100">
                Celebrating excellence in patient care and clinical outcomes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.2}s both`
                  }}
                >
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center mr-4 shadow-lg flex-shrink-0">
                      <span className="text-white text-xl">🏆</span>
                    </div>
                    <p className="text-blue-100 leading-relaxed">
                      {achievement}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Treatment Philosophy */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8">
              💬 Treatment Philosophy
            </h2>
            
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-3xl p-12 shadow-2xl border border-blue-100">
              <blockquote className="text-2xl md:text-3xl text-slate-700 leading-relaxed font-light italic mb-8">
                "My goal is not just to treat pain, but to find and fix the root cause — restoring strength, movement, and confidence in every patient."
              </blockquote>
              
              <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-blue-700 mx-auto mb-8"></div>
              
              <p className="text-lg text-slate-600 leading-relaxed">
                Dr. Jasti's approach emphasizes a perfect blend of modern physiotherapy and classical osteopathy/chiropractic techniques, ensuring truly personalized care for each patient. Her philosophy centers on understanding the whole person, not just the symptoms, leading to more effective and lasting results.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Areas of Expertise */}
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                🌍 Areas of Expertise
              </h2>
              <p className="text-xl text-slate-600">
                Comprehensive care across all aspects of physiotherapy and rehabilitation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {expertiseAreas.map((area, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-blue-100 text-center"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-white text-2xl">🌍</span>
                  </div>
                  <h3 className="text-slate-700 font-semibold leading-relaxed">
                    {area}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Experience Expert Care with Dr. Visakha Jasti
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Join thousands of satisfied patients who have experienced transformative care under the guidance of our founder and chief physiotherapist
          </p>
          <Button
            onClick={handleBookConsultation}
            className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            Book Your Personal Consultation Today
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChiefPhysiotherapistPage; 