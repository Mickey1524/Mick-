import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { portfolioData } from '../mock';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === portfolioData.testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? portfolioData.testimonials.length - 1 : prev - 1
    );
  };

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Client <span className="text-red-500">Testimonials</span>
          </h2>
          <div className="w-20 h-1 bg-red-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-xl text-gray-400 max-w-3xl mx-auto">
            What colleagues and clients say about my work
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Main Testimonial Card */}
          <Card className="bg-black/50 border-gray-700 hover:border-red-500/50 transition-all duration-300">
            <CardContent className="p-8 md:p-12">
              
              {/* Quote Icon */}
              <div className="flex justify-center mb-8">
                <div className="p-4 bg-red-500/20 rounded-full">
                  <Quote className="w-8 h-8 text-red-500" />
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="text-center">
                
                {/* Stars */}
                <div className="flex justify-center mb-6">
                  {[...Array(portfolioData.testimonials[currentTestimonial].rating)].map((_, index) => (
                    <Star key={index} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl text-gray-300 font-medium leading-relaxed mb-8 italic">
                  "{portfolioData.testimonials[currentTestimonial].content}"
                </blockquote>

                {/* Author */}
                <div className="space-y-2">
                  <div className="text-lg font-semibold text-white">
                    {portfolioData.testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-red-400">
                    {portfolioData.testimonials[currentTestimonial].position}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-8">
            <Button
              onClick={prevTestimonial}
              variant="outline"
              size="sm"
              className="border-gray-600 text-gray-400 hover:border-red-500 hover:text-red-400"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {portfolioData.testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial 
                      ? 'bg-red-500 scale-125' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={nextTestimonial}
              variant="outline"
              size="sm"
              className="border-gray-600 text-gray-400 hover:border-red-500 hover:text-red-400"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>

        {/* All Testimonials Preview */}
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {portfolioData.testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className={`bg-gray-800/50 border-gray-700 hover:border-red-500/50 transition-all duration-300 cursor-pointer ${
                index === currentTestimonial ? 'ring-2 ring-red-500/50' : ''
              }`}
              onClick={() => setCurrentTestimonial(index)}
            >
              <CardContent className="p-6">
                
                {/* Mini Stars */}
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, starIndex) => (
                    <Star key={starIndex} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Mini Quote */}
                <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                  "{testimonial.content}"
                </p>

                {/* Mini Author */}
                <div className="border-t border-gray-700 pt-4">
                  <div className="text-sm font-semibold text-white mb-1">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-red-400">
                    {testimonial.position}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recommendation CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-red-500/10 to-transparent rounded-lg p-8 border border-red-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Work Together?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Join the growing list of satisfied clients who have transformed their data strategy with my expertise.
            </p>
            <Button
              onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Get Started Today
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;