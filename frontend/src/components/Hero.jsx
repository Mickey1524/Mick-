import React, { useState, useEffect } from 'react';
import { ChevronDown, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioData } from '../mock';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const phrases = [
    'Turning Data Into Business Value',
    'Building ML Models That Matter', 
    'Driving Business Growth Through Analytics'
  ];
  
  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    const currentPhrase = phrases[currentPhraseIndex];
    
    const timer = setInterval(() => {
      if (!isDeleting && index < currentPhrase.length) {
        // Typing
        setTypedText(currentPhrase.slice(0, index + 1));
        index++;
      } else if (!isDeleting && index === currentPhrase.length) {
        // Pause at end
        setTimeout(() => {
          isDeleting = true;
        }, 2000);
      } else if (isDeleting && index > 0) {
        // Deleting
        setTypedText(currentPhrase.slice(0, index - 1));
        index--;
      } else if (isDeleting && index === 0) {
        // Move to next phrase
        isDeleting = false;
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    }, isDeleting ? 50 : 100);

    return () => clearInterval(timer);
  }, [currentPhraseIndex]);

  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,9,20,0.1)_0%,transparent_50%)]"></div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="text-center lg:text-left space-y-8">
          <div className="space-y-4">
            <div className="inline-block bg-red-500/10 border border-red-500/20 rounded-full px-4 py-2">
              <span className="text-red-400 text-sm font-medium">Available for Remote & Relocation</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
              <span className="text-white">Hi, I'm </span>
              <span className="text-red-500">{portfolioData.personal.name}</span>
            </h1>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-300">
              {portfolioData.personal.title}
            </h2>
            
            <div className="h-12 flex items-center justify-center lg:justify-start">
              <span className="text-xl sm:text-2xl text-gray-400 font-mono">
                {typedText}
                <span className="animate-pulse">|</span>
              </span>
            </div>
          </div>

          <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
            {portfolioData.personal.bio}
          </p>

          {/* Contact Info */}
          <div className="flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-gray-400">
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-red-500" />
              <span>{portfolioData.personal.email}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-red-500" />
              <span>{portfolioData.personal.phone}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-red-500" />
              <span>{portfolioData.personal.location}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center lg:justify-start">
            <Button 
              onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <Mail className="w-5 h-5 mr-2" />
              Get In Touch
            </Button>
          </div>
        </div>

        {/* Profile Image */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative group">
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-red-500/20 to-transparent rounded-full blur-xl group-hover:from-red-500/30 transition-all duration-500"></div>
            
            {/* Image Container */}
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full overflow-hidden border-4 border-red-500/30 group-hover:border-red-500/50 transition-all duration-500">
              <img
                src={portfolioData.personal.profileImage}
                alt={portfolioData.personal.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent group-hover:from-red-500/20 transition-all duration-500"></div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
              4+ Years
            </div>
            <div className="absolute -bottom-4 -left-4 bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm border border-red-500/30">
              Available Now
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button
          onClick={scrollToAbout}
          className="text-gray-400 hover:text-red-500 transition-colors p-2"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>

      {/* Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-red-500/10 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;