import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, ExternalLink, Send } from 'lucide-react';
import { formHandlers } from '../mock';
import { useToast } from '../hooks/use-toast';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const { toast } = useToast();

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setIsSubscribing(true);
    
    try {
      const response = await formHandlers.subscribeNewsletter(email);
      if (response.success) {
        toast({
          title: "Successfully Subscribed!",
          description: "Thank you for subscribing to our newsletter.",
        });
        setEmail('');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubscribing(false);
    }
  };

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Team", href: "#team" },
    { name: "Locations", href: "#branches" },
    { name: "Contact", href: "#contact" }
  ];

  const services = [
    { name: "Sports Injury Recovery", href: "#services" },
    { name: "Pain Management", href: "#services" },
    { name: "Chiropractic Care", href: "#services" },
    { name: "Rehabilitation", href: "#services" },
    { name: "Wellness Programs", href: "#services" },
    { name: "Corporate Wellness", href: "#services" }
  ];

  const socialLinks = [
    { icon: Facebook, name: "Facebook", href: "#" },
    { icon: Twitter, name: "Twitter", href: "#" },
    { icon: Instagram, name: "Instagram", href: "#" },
    { icon: ExternalLink, name: "LinkedIn", href: "#" }
  ];

  return (
    <footer className="bg-gradient-to-br from-[#204080] to-[#2E5AAC] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="relative">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h3 className="text-3xl font-bold mb-4">Elite Physiotherapy</h3>
                <p className="text-blue-100 text-lg leading-relaxed">
                  For over 22 years, we've been dedicated to restoring movement, relieving pain, 
                  and uplifting lives through expert physiotherapy and wellness care.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone size={18} className="text-blue-200" />
                  <span className="text-blue-100">(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={18} className="text-blue-200" />
                  <span className="text-blue-100">info@elitephysio.com</span>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin size={18} className="text-blue-200 mt-1 flex-shrink-0" />
                  <div className="text-blue-100">
                    <p>Downtown: 123 Medical Plaza, Downtown District</p>
                    <p>Lakeside: 456 Wellness Avenue, Lakeside Community</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock size={18} className="text-blue-200" />
                  <span className="text-blue-100">Mon-Fri: 8AM-8PM | Sat: 8AM-4PM</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                <span className="text-blue-200 text-sm">Follow Us:</span>
                <div className="flex space-x-3">
                  {socialLinks.map((social, index) => {
                    const IconComponent = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.href}
                        className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors duration-300"
                        aria-label={social.name}
                      >
                        <IconComponent size={18} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-blue-100 hover:text-white transition-colors duration-300 hover:underline"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <a
                      href={service.href}
                      className="text-blue-100 hover:text-white transition-colors duration-300 hover:underline"
                    >
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="mt-16 pt-12 border-t border-white/20">
            <div className="max-w-2xl mx-auto text-center space-y-6">
              <h4 className="text-2xl font-bold">Stay Updated with Health Tips & News</h4>
              <p className="text-blue-100 text-lg">
                Subscribe to our newsletter for expert health advice, wellness tips, and clinic updates.
              </p>
              
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 bg-white/10 border-white/30 text-white placeholder-blue-200 focus:bg-white/20 focus:border-white"
                />
                <Button
                  type="submit"
                  disabled={isSubscribing}
                  className="bg-white text-[#204080] hover:bg-blue-50 px-6 py-2 font-semibold transition-all duration-300"
                >
                  {isSubscribing ? (
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-[#204080] border-t-transparent"></div>
                      <span>Subscribing...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Send size={16} />
                      <span>Subscribe</span>
                    </div>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 bg-black/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-blue-200 text-sm">
                © 2024 Elite Physiotherapy. All rights reserved.
              </div>
              <div className="flex items-center space-x-6 text-sm text-blue-200">
                <a href="#" className="hover:text-white transition-colors duration-300">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-white transition-colors duration-300">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-white transition-colors duration-300">
                  HIPAA Compliance
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;