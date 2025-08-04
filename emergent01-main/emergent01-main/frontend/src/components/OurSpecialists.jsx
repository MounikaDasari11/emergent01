import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Star, GraduationCap, Clock, Award, User } from 'lucide-react';
import { clinicData } from '../mock';
import { Link } from 'react-router-dom';

const director = {
  id: 'director',
  name: 'Dr. Harish Jasti',
  credentials: 'Founder & Director',
  specialty: 'Chief Physiotherapist, Orthopedic & Sports Rehab Specialist',
  experience: '22+ years',
  description: 'Visionary leader, expert in complex rehabilitation, and founder of the clinic.',
  image: 'https://randomuser.me/api/portraits/men/32.jpg', // Sample photo
};

const OurSpecialists = () => {
  // Filter out the director if present in teamMembers
  const otherDoctors = clinicData.teamMembers.filter(
    (member) => member.name !== director.name
  );

  return (
    <section id="team" className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent"></div>
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#204080]/5 rounded-full blur-3xl -translate-x-1/2"></div>
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-[#2E5AAC]/5 rounded-full blur-3xl translate-x-1/3"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#204080]/10 text-[#204080] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <GraduationCap size={16} />
            <span>Meet Our Specialists</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#204080] mb-6 font-serif">
            Qualified Professionals
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#204080] to-[#2E5AAC]">
              Dedicated to Your Care
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our distinguished team of certified physiotherapists brings decades of combined 
            experience and specialized expertise to deliver exceptional patient outcomes.
          </p>
        </div>

        {/* Director/Fouder Card */}
        <div className="mb-12 flex justify-center">
          <Card className="group overflow-hidden bg-white shadow-2xl border-0 transition-all duration-500 transform hover:-translate-y-2 max-w-sm w-full">
            <div className="relative overflow-hidden">
              <img
                src={director.image}
                alt={director.name}
                className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white px-4 py-1 rounded-full shadow-lg flex items-center space-x-2">
                <User size={16} />
                <span className="font-semibold text-sm">Director</span>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-[#204080] group-hover:text-[#2E5AAC] transition-colors duration-300">
                  {director.name}
                </h3>
                <div className="space-y-1">
                  <Badge variant="outline" className="text-[#204080] border-[#204080]/30">
                    {director.credentials}
                  </Badge>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-gray-700 font-medium">{director.specialty}</p>
                <div className="flex items-center space-x-2 text-gray-500">
                  <Award size={14} />
                  <span className="text-sm">{director.experience}</span>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed mb-2">{director.description}</p>
              <div className="flex justify-end">
                <Link to="/chief-physiotherapist" className="text-blue-600 hover:text-blue-800 font-semibold underline text-sm">
                  Read more
                </Link>
              </div>
            </div>
          </Card>
        </div>

        {/* Other Doctors */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {otherDoctors.map((member, index) => (
            <Card key={member.id} className="group overflow-hidden bg-white shadow-lg hover:shadow-2xl border-0 transition-all duration-500 transform hover:-translate-y-2">
              {/* Member Photo */}
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#204080]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {/* Overlay Content */}
                <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock size={14} />
                    <span className="text-sm">{member.experience} experience</span>
                  </div>
                  <p className="text-xs text-blue-100 line-clamp-2">
                    {member.description}
                  </p>
                </div>
              </div>
              {/* Member Info */}
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-[#204080] group-hover:text-[#2E5AAC] transition-colors duration-300">
                    {member.name}
                  </h3>
                  <div className="space-y-1">
                    <Badge variant="outline" className="text-[#204080] border-[#204080]/30">
                      {member.credentials}
                    </Badge>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-gray-700 font-medium">{member.specialty}</p>
                  <div className="flex items-center space-x-2 text-gray-500">
                    <Award size={14} />
                    <span className="text-sm">{member.experience}</span>
                  </div>
                </div>
                {/* Rating */}
                <div className="flex items-center space-x-1 pt-2 border-t border-gray-100">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                  <span className="text-sm text-gray-600 ml-2">Expert Level</span>
                </div>
                {/* Hover Effect Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#204080]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </Card>
          ))}
        </div>

        {/* Team Stats and CTA remain unchanged */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-100">
            <div className="text-3xl font-bold text-[#204080] mb-2">50+</div>
            <div className="text-gray-600 text-sm">Combined Years Experience</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-100">
            <div className="text-3xl font-bold text-[#204080] mb-2">25+</div>
            <div className="text-gray-600 text-sm">Professional Certifications</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-100">
            <div className="text-3xl font-bold text-[#204080] mb-2">100%</div>
            <div className="text-gray-600 text-sm">Board Certified</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-100">
            <div className="text-3xl font-bold text-[#204080] mb-2">10+</div>
            <div className="text-gray-600 text-sm">Specialized Areas</div>
          </div>
        </div>
        <div className="mt-16 text-center">
          <Card className="max-w-4xl mx-auto p-8 bg-gradient-to-r from-[#204080] to-[#2E5AAC] text-white border-0 shadow-2xl">
            <h3 className="text-2xl font-bold mb-4">Ready to Meet Your Care Specialists?</h3>
            <p className="text-blue-100 mb-6 text-lg">
              Schedule a consultation to discuss your needs with one of our expert physiotherapists
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-[#204080] font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-300 shadow-lg">
                Schedule Consultation
              </button>
              <button className="px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-[#204080] font-semibold rounded-lg transition-all duration-300">
                Learn More About Our Specialists
              </button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default OurSpecialists;