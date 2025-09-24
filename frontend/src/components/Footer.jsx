import React from 'react';
import { Heart, ArrowUp, Mail, Phone, MapPin, Github, ExternalLink, Twitter } from 'lucide-react';
import { portfolioData } from '../mock';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: ExternalLink, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Mail, href: `mailto:${portfolioData.personal.email}`, label: "Email" }
  ];

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <footer className="bg-gradient-to-t from-black to-gray-900 border-t border-gray-800">
      
      {/* Back to Top Button */}
      <div className="relative">
        <button
          onClick={scrollToTop}
          className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
          
          {/* Brand & Description */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {portfolioData.personal.name}
              </h3>
              <p className="text-red-400 text-lg font-semibold mb-4">
                {portfolioData.personal.title}
              </p>
              <p className="text-gray-300 leading-relaxed">
                Passionate about transforming complex data into actionable insights. 
                Specializing in healthcare analytics, financial modeling, and machine learning 
                solutions that drive business growth and innovation.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-4 h-4 text-red-500" />
                <a href={`mailto:${portfolioData.personal.email}`} className="hover:text-red-400 transition-colors">
                  {portfolioData.personal.email}
                </a>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="w-4 h-4 text-red-500" />
                <a href={`tel:${portfolioData.personal.phone}`} className="hover:text-red-400 transition-colors">
                  {portfolioData.personal.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="w-4 h-4 text-red-500" />
                <span>{portfolioData.personal.location} • {portfolioData.personal.relocate}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => document.querySelector(link.href).scrollIntoView({ behavior: 'smooth' })}
                    className="text-gray-400 hover:text-red-400 transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Data Analytics</li>
              <li>Machine Learning</li>
              <li>Predictive Modeling</li>
              <li>Data Visualization</li>
              <li>ETL Pipeline Design</li>
              <li>Cloud Data Solutions</li>
            </ul>
          </div>
        </div>

        {/* Social Links & Availability */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            
            {/* Social Links */}
            <div className="flex items-center space-x-6">
              <span className="text-gray-400">Connect with me:</span>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={social.label}
                      className="text-gray-400 hover:text-red-400 transition-colors p-2 hover:bg-red-500/20 rounded-full"
                    >
                      <IconComponent className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Availability Badge */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-semibold">Available for new opportunities</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-gray-400">
            
            {/* Copyright */}
            <div className="flex items-center space-x-1">
              <span>© 2024 {portfolioData.personal.name}. Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>and lots of ☕</span>
            </div>

            {/* Tech Stack */}
            <div className="flex items-center space-x-4">
              <span>Built with React, FastAPI & MongoDB</span>
              <span>•</span>
              <span>Deployed on AWS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,9,20,0.1)_0%,transparent_50%)]"></div>
      </div>
    </footer>
  );
};

export default Footer;