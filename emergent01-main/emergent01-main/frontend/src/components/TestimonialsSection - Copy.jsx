import React from 'react';
import { Card } from './ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Star, Quote } from 'lucide-react';
import { clinicData } from '../mock';

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#204080]/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#2E5AAC]/5 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#204080]/10 text-[#204080] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star size={16} />
            <span>Patient Stories</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-[#204080] mb-6 font-serif">
            Life-Changing Results
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#204080] to-[#2E5AAC]">
              Real Patient Stories
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover how our expert care has transformed lives, restored mobility, 
            and helped thousands achieve their wellness goals.
          </p>
        </div>

        <Carousel className="w-full max-w-6xl mx-auto">
          <CarouselContent>
            {clinicData.testimonials.map((testimonial, index) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                <Card className="group h-full p-0 overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-0">
                  {/* Client Photo */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#204080]/80 via-transparent to-transparent"></div>
                    
                    {/* Quote Icon */}
                    <div className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full">
                      <Quote size={20} className="text-white" />
                    </div>

                    {/* Rating */}
                    <div className="absolute bottom-4 left-4 flex items-center space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    {/* Testimonial Text */}
                    <blockquote className="text-gray-700 leading-relaxed italic">
                      "{testimonial.testimonial}"
                    </blockquote>

                    {/* Client Info */}
                    <div className="pt-4 border-t border-gray-100">
                      <div className="space-y-1">
                        <h4 className="font-bold text-[#204080] group-hover:text-[#2E5AAC] transition-colors duration-300">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-gray-600">{testimonial.role}</p>
                      </div>
                    </div>

                    {/* Verification Badge */}
                    <div className="flex items-center space-x-2 text-xs text-green-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Verified Patient</span>
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#204080]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-[#204080] border-[#204080] hover:bg-[#204080] hover:text-white -left-12" />
          <CarouselNext className="text-[#204080] border-[#204080] hover:bg-[#204080] hover:text-white -right-12" />
        </Carousel>

        {/* Testimonial Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 text-center bg-gradient-to-br from-[#204080] to-[#2E5AAC] text-white border-0 shadow-xl">
            <div className="space-y-2">
              <div className="text-3xl font-bold">98%</div>
              <div className="text-blue-100 text-sm">Satisfaction Rate</div>
            </div>
          </Card>
          
          <Card className="p-6 text-center bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-[#204080]">5000+</div>
              <div className="text-gray-600 text-sm">Success Stories</div>
            </div>
          </Card>
          
          <Card className="p-6 text-center bg-gradient-to-br from-amber-400 to-orange-500 text-white border-0 shadow-xl">
            <div className="space-y-2">
              <div className="text-3xl font-bold">4.9</div>
              <div className="text-orange-100 text-sm">Average Rating</div>
            </div>
          </Card>
          
          <Card className="p-6 text-center bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-[#204080]">22+</div>
              <div className="text-gray-600 text-sm">Years Trusted</div>
            </div>
          </Card>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Card className="max-w-4xl mx-auto p-8 bg-gradient-to-r from-[#204080] to-[#2E5AAC] text-white border-0 shadow-2xl">
            <h3 className="text-2xl font-bold mb-4">Join Thousands of Satisfied Patients</h3>
            <p className="text-blue-100 mb-6 text-lg">
              Experience the same life-changing care that has helped so many achieve their wellness goals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-[#204080] font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-300 shadow-lg">
                Start Your Journey
              </button>
              <button className="px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-[#204080] font-semibold rounded-lg transition-all duration-300">
                Read More Stories
              </button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;