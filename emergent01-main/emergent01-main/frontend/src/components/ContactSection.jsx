import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Calendar, MessageCircle } from 'lucide-react';
import { formHandlers } from '../mock';
import { useToast } from '../hooks/use-toast';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    preferredTime: '',
    urgency: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await formHandlers.submitContact(formData);
      if (response.success) {
        toast({
          title: "Message Sent Successfully!",
          description: "We will contact you within 24 hours.",
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          message: '',
          preferredTime: '',
          urgency: ''
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      info: "(555) 123-4567",
      description: "Available 24/7 for emergencies"
    },
    {
      icon: Mail,
      title: "Email Us",
      info: "info@elitephysio.com",
      description: "We'll respond within 2 hours"
    },
    {
      icon: MapPin,
      title: "Visit Our Clinics",
      info: "2 Premium Locations",
      description: "Downtown & Lakeside branches"
    },
    {
      icon: Clock,
      title: "Operating Hours",
      info: "Mon-Fri: 8AM-8PM",
      description: "Extended weekend hours"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#204080]/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#2E5AAC]/5 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#204080]/10 text-[#204080] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <MessageCircle size={16} />
            <span>Contact Us</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-[#204080] mb-6 font-serif">
            Get in Touch
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#204080] to-[#2E5AAC]">
              Start Your Journey Today
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to take the first step toward better health? Contact us to schedule your 
            consultation or learn more about our services.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          {/* Contact Form */}
          <Card className="p-8 bg-white/80 backdrop-blur-sm border-0 shadow-2xl">
            <h3 className="text-2xl font-bold text-[#204080] mb-6">Send us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Full Name *</label>
                  <Input
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Your full name"
                    required
                    className="border-gray-200 focus:border-[#204080] focus:ring-[#204080]/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Phone Number *</label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="(555) 123-4567"
                    required
                    className="border-gray-200 focus:border-[#204080] focus:ring-[#204080]/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email Address *</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your.email@example.com"
                  required
                  className="border-gray-200 focus:border-[#204080] focus:ring-[#204080]/20"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Service of Interest</label>
                  <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                    <SelectTrigger className="border-gray-200 focus:border-[#204080] focus:ring-[#204080]/20">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sports">Sports Injury Recovery</SelectItem>
                      <SelectItem value="pain">Pain Relief & Management</SelectItem>
                      <SelectItem value="chiro">Chiropractic Care</SelectItem>
                      <SelectItem value="rehab">Rehabilitation</SelectItem>
                      <SelectItem value="wellness">Wellness Programs</SelectItem>
                      <SelectItem value="corporate">Corporate Wellness</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Preferred Contact Time</label>
                  <Select value={formData.preferredTime} onValueChange={(value) => handleInputChange('preferredTime', value)}>
                    <SelectTrigger className="border-gray-200 focus:border-[#204080] focus:ring-[#204080]/20">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning (8AM-12PM)</SelectItem>
                      <SelectItem value="afternoon">Afternoon (12PM-5PM)</SelectItem>
                      <SelectItem value="evening">Evening (5PM-8PM)</SelectItem>
                      <SelectItem value="anytime">Anytime</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Message</label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder="Tell us about your condition, goals, or any questions you have..."
                  rows={4}
                  className="border-gray-200 focus:border-[#204080] focus:ring-[#204080]/20"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Urgency Level</label>
                <Select value={formData.urgency} onValueChange={(value) => handleInputChange('urgency', value)}>
                  <SelectTrigger className="border-gray-200 focus:border-[#204080] focus:ring-[#204080]/20">
                    <SelectValue placeholder="How urgent is your need?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="routine">Routine - Within a week</SelectItem>
                    <SelectItem value="soon">Soon - Within 2-3 days</SelectItem>
                    <SelectItem value="urgent">Urgent - Same day</SelectItem>
                    <SelectItem value="emergency">Emergency - Immediate</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#204080] to-[#2E5AAC] hover:shadow-xl text-white py-3 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    <span>Sending...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Send size={20} />
                    <span>Send Message</span>
                  </div>
                )}
              </Button>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="grid gap-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <Card key={index} className="group p-6 bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0 p-3 bg-gradient-to-br from-[#204080] to-[#2E5AAC] rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <IconComponent size={24} className="text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-[#204080] group-hover:text-[#2E5AAC] transition-colors duration-300">
                          {info.title}
                        </h4>
                        <p className="text-gray-800 font-medium">{info.info}</p>
                        <p className="text-gray-600 text-sm">{info.description}</p>
                      </div>
                    </div>
                    
                    {/* Hover effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#204080]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                  </Card>
                );
              })}
            </div>

            {/* Quick Actions */}
            <Card className="p-6 bg-gradient-to-r from-[#204080] to-[#2E5AAC] text-white border-0 shadow-2xl">
              <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-3 rounded-lg font-medium transition-all duration-300">
                  <Calendar size={18} />
                  <span>Book Emergency Appointment</span>
                </button>
                <button className="w-full flex items-center justify-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-3 rounded-lg font-medium transition-all duration-300">
                  <Phone size={18} />
                  <span>Call Now for Immediate Help</span>
                </button>
                <button className="w-full flex items-center justify-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-3 rounded-lg font-medium transition-all duration-300">
                  <MessageCircle size={18} />
                  <span>Live Chat with Expert</span>
                </button>
              </div>
            </Card>

            {/* Trust Badges */}
            <Card className="p-6 bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
              <h4 className="text-lg font-bold text-[#204080] mb-4">Your Privacy is Protected</h4>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span>Secure Data Encryption</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span>No Information Sharing</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;