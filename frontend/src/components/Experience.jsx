import React from 'react';
import { MapPin, Calendar, ChevronRight, ExternalLink } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { portfolioData } from '../mock';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Work <span className="text-red-500">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-red-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-xl text-gray-400 max-w-3xl mx-auto">
            Driving data-driven decisions across healthcare and finance industries
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {portfolioData.experience.map((job, index) => (
            <Card key={job.id} className="bg-gray-900 border-gray-700 hover:border-red-500/50 transition-all duration-500 overflow-hidden group">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-12 gap-0">
                  
                  {/* Image Section */}
                  <div className="lg:col-span-4 relative">
                    <div className="aspect-video lg:aspect-square relative overflow-hidden">
                      <img
                        src={job.image}
                        alt={`${job.company} work environment`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent lg:bg-gradient-to-t lg:from-black/60 lg:via-transparent lg:to-transparent"></div>
                      
                      {/* Company Badge */}
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-red-500 text-white hover:bg-red-600">
                          {index === 0 ? 'Current' : 'Previous'}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="lg:col-span-8 p-6 lg:p-8">
                    
                    {/* Header */}
                    <div className="mb-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <h3 className="text-2xl font-bold text-white mb-2 sm:mb-0">
                          {job.position}
                        </h3>
                        <Badge variant="outline" className="border-red-500 text-red-400 w-fit">
                          <Calendar className="w-3 h-3 mr-1" />
                          {job.duration}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-gray-400">
                        <h4 className="text-xl font-semibold text-red-400">{job.company}</h4>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{job.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Key Highlights */}
                    <div className="mb-6">
                      <h5 className="text-lg font-semibold text-white mb-4">Key Achievements</h5>
                      <div className="space-y-3">
                        {job.highlights.map((highlight, highlightIndex) => (
                          <div key={highlightIndex} className="flex items-start space-x-3 group/item">
                            <ChevronRight className="w-4 h-4 text-red-500 mt-1 flex-shrink-0 group-hover/item:translate-x-1 transition-transform" />
                            <p className="text-gray-300 leading-relaxed">{highlight}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h5 className="text-lg font-semibold text-white mb-4">Technologies Used</h5>
                      <div className="flex flex-wrap gap-2">
                        {job.technologies.map((tech, techIndex) => (
                          <Badge 
                            key={techIndex} 
                            variant="secondary" 
                            className="bg-gray-800 text-gray-300 hover:bg-red-500/20 hover:text-red-400 transition-colors"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-red-500/10 to-transparent rounded-lg p-8 border border-red-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Drive Your Data Strategy?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Let's discuss how my experience in healthcare analytics and financial modeling 
              can help transform your organization's data into competitive advantages.
            </p>
            <button
              onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Let's Connect</span>
              <ExternalLink className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;