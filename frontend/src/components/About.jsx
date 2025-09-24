import React from 'react';
import { GraduationCap, Award, TrendingUp, Users } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { portfolioData } from '../mock';

const About = () => {
  const stats = [
    { icon: TrendingUp, label: "Years Experience", value: "4+", color: "text-red-500" },
    { icon: Award, label: "Projects Completed", value: "20+", color: "text-green-500" },
    { icon: Users, label: "Teams Collaborated", value: "15+", color: "text-blue-500" },
    { icon: GraduationCap, label: "Certifications", value: "5+", color: "text-purple-500" },
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            About <span className="text-red-500">Me</span>
          </h2>
          <div className="w-20 h-1 bg-red-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-white">
                Passionate Data Analyst & Problem Solver
              </h3>
              
              <div className="text-gray-300 space-y-4 text-lg leading-relaxed">
                <p>
                  With over 4 years of experience in data analytics, I specialize in transforming 
                  complex datasets into actionable business insights. My journey spans across 
                  healthcare and finance industries, where I've consistently delivered solutions 
                  that drive operational efficiency and strategic decision-making.
                </p>
                
                <p>
                  Currently at CVS Health, I lead initiatives in telehealth analytics and 
                  predictive modeling for patient care. Previously at DMI Finance, I developed 
                  ML-powered credit risk assessment systems that significantly reduced financial losses.
                </p>
                
                <p>
                  I'm passionate about leveraging cutting-edge technologies like Python, 
                  machine learning, and cloud platforms to solve real-world problems and 
                  create measurable business impact.
                </p>
              </div>
            </div>

            {/* Key Strengths */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-white">Key Strengths</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Predictive Modeling",
                  "ETL Pipeline Design", 
                  "Data Visualization",
                  "Machine Learning",
                  "Statistical Analysis",
                  "Cloud Architecture"
                ].map((strength, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-gray-300">{strength}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card key={index} className="bg-black/50 border-gray-700 hover:border-red-500/50 transition-all duration-300 group hover:scale-105">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="flex justify-center">
                      <div className="p-3 bg-gray-800 rounded-full group-hover:bg-red-500/20 transition-colors">
                        <IconComponent className={`w-8 h-8 ${stat.color}`} />
                      </div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-gray-400 text-sm">{stat.label}</div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Education Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Education</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {portfolioData.education.map((edu, index) => (
              <Card key={index} className="bg-black/50 border-gray-700 hover:border-red-500/50 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-red-500/20 rounded-full">
                      <GraduationCap className="w-6 h-6 text-red-500" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-white mb-1">{edu.degree}</h4>
                      <p className="text-red-400 mb-1">{edu.institution}</p>
                      <p className="text-gray-400 text-sm">{edu.location} • {edu.year}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Certifications</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {portfolioData.certifications.map((cert, index) => (
              <Card key={index} className="bg-black/50 border-gray-700 hover:border-red-500/50 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-green-500/20 rounded-full">
                      <Award className="w-6 h-6 text-green-500" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-white mb-1">{cert.name}</h4>
                      <p className="text-green-400 mb-1">{cert.issuer}</p>
                      <p className="text-gray-400 text-sm">{cert.year} • ID: {cert.credentialId}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;