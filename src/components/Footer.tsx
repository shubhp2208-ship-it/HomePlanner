import React from 'react';
import { Home, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    'Architectural Design',
    'Interior Design',
    'Construction Services',
    'Renovation & Remodeling',
    'Smart Home Integration',
    'Consultation & Planning'
  ];

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Our Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
    { name: 'Get Quote', href: '#contact' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:bg-sky-500' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:bg-pink-600' },
    { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:bg-blue-700' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-900 text-white w-full">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative px-4 sm:px-6 lg:px-8 py-20 w-full">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 lg:gap-12 mb-16 w-full">
          {/* Company Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative h-16 w-16 rounded-2xl overflow-hidden bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                  <img 
                    src="/image.png" 
                    alt="HomeTown Logo" 
                    className="h-full w-full object-cover" 
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const fallbackIcon = e.currentTarget.parentElement.querySelector('.home-icon');
                      if (fallbackIcon) {
                        fallbackIcon.style.display = 'block';
                      }
                    }}
                  />
                  <Home className="h-8 w-8 text-white home-icon" style={{display: 'none'}} />
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white">HomeTown</h2>
                <p className="text-sm text-cyan-400 font-medium">Home Design & Construction</p>
              </div>
            </div>
            <p className="text-slate-300 leading-relaxed text-lg">
              Building dreams into reality with exceptional design, quality construction, and personalized service for over 15 years.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className={`group relative bg-slate-800 backdrop-blur-sm p-4 rounded-2xl ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-2xl border border-slate-700 hover:border-slate-600`}
                >
                  <social.icon className="h-6 w-6 relative z-10" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white relative">
              Our Services
              <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
            </h3>
            <ul className="space-y-4">
              {services.map((service, index) => (
                <li key={index} className="transform transition-all duration-200 hover:translate-x-2">
                  <a href="#services" className="text-slate-300 hover:text-white transition-all duration-200 flex items-center group text-lg">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-4 opacity-50 group-hover:opacity-100 transition-all duration-200"></div>
                    <span className="group-hover:text-cyan-400">{service}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white relative">
              Quick Links
              <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-green-500 to-blue-500 rounded-full"></div>
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li key={index} className="transform transition-all duration-200 hover:translate-x-2">
                  <a href={link.href} className="text-slate-300 hover:text-white transition-all duration-200 flex items-center group text-lg">
                    <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mr-4 opacity-50 group-hover:opacity-100 transition-all duration-200"></div>
                    <span className="group-hover:text-green-400">{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6 min-w-0">
            <h3 className="text-2xl font-bold text-white relative">
              Contact Info
              <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
            </h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4 group p-4 rounded-xl bg-slate-800 bg-opacity-30 border border-slate-700 hover:border-slate-600 transition-all duration-300">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <div className="text-slate-300 text-lg">
                  <p className="font-medium">123 Design Street</p>
                  <p>Los Angeles, CA 90210</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 group p-4 rounded-xl bg-slate-800 bg-opacity-30 border border-slate-700 hover:border-slate-600 transition-all duration-300">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-lg">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <a href="tel:+15551234567" className="text-slate-300 hover:text-cyan-400 transition-colors text-lg font-medium">
                  +1 (555) 123-4567
                </a>
              </div>
              <div className="flex items-center space-x-4 group p-4 rounded-xl bg-slate-800 bg-opacity-30 border border-slate-700 hover:border-slate-600 transition-all duration-300">
                <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-lg flex-shrink-0">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                <a href="mailto:hometownplanner@gmail.com" className="text-slate-300 hover:text-green-400 transition-colors text-sm sm:text-base lg:text-lg font-medium break-all overflow-hidden">
                hometownplanner@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 pt-10 w-full">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            <div className="text-center lg:text-left">
              <p className="text-slate-300 text-lg">
                © {currentYear} <span className="font-semibold text-white">HomeTown</span>. All rights reserved.
              </p>
              <p className="text-slate-400 text-sm mt-1">Built with passion and precision.</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8">
              <div className="flex flex-wrap justify-center gap-6">
                <a href="#" className="text-slate-300 hover:text-cyan-400 text-sm transition-colors duration-200 hover:underline">
                  Privacy Policy
                </a>
                <a href="#" className="text-slate-300 hover:text-cyan-400 text-sm transition-colors duration-200 hover:underline">
                  Terms of Service
                </a>
                <a href="#" className="text-slate-300 hover:text-cyan-400 text-sm transition-colors duration-200 hover:underline">
                  Cookie Policy
                </a>
              </div>
              <button
                onClick={scrollToTop}
                className="relative bg-gradient-to-r from-blue-500 to-cyan-500 p-4 rounded-2xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 hover:scale-110 group shadow-2xl"
                aria-label="Scroll to top"
              >
                <ArrowUp className="h-5 w-5 text-white relative z-10 group-hover:-translate-y-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;