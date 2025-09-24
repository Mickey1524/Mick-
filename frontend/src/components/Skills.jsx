import React, { useEffect, useState, useRef } from 'react';
import { Code, Database, BarChart3, Cloud, Wrench } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';
import { portfolioData } from '../mock';

const Skills = () => {
  const [animatedSkills, setAnimatedSkills] = useState({});
  const sectionRef = useRef(null);

  const skillIcons = {
    'Programming Languages': Code,
    'Data Analysis & ML': BarChart3,
    'Visualization & BI': BarChart3,
    'Cloud & Databases': Cloud,
    'Tools & Frameworks': Wrench
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate skills with staggered delays
            portfolioData.skills.forEach((skill, index) => {
              setTimeout(() => {
                setAnimatedSkills(prev => ({
                  ...prev,
                  [skill.category]: skill.proficiency
                }));
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Technical <span className="text-red-500">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-red-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-xl text-gray-400 max-w-3xl mx-auto">
            Proficient in modern data analytics tools and technologies
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {portfolioData.skills.map((skillCategory, index) => {
            const IconComponent = skillIcons[skillCategory.category];
            const animatedValue = animatedSkills[skillCategory.category] || 0;

            return (
              <Card 
                key={index} 
                className="bg-black/50 border-gray-700 hover:border-red-500/50 transition-all duration-500 group hover:scale-105"
              >
                <CardContent className="p-6">
                  
                  {/* Category Header */}
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2 bg-red-500/20 rounded-full group-hover:bg-red-500/30 transition-colors">
                      <IconComponent className="w-6 h-6 text-red-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{skillCategory.category}</h3>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-400">Proficiency</span>
                      <span className="text-sm text-red-400 font-semibold">
                        {animatedValue}%
                      </span>
                    </div>
                    <Progress 
                      value={animatedValue} 
                      className="h-2 bg-gray-800"
                    />
                  </div>

                  {/* Skills List */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
                      Key Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillCategory.items.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded-md hover:bg-red-500/20 hover:text-red-400 transition-colors cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Skills Highlight */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: "Machine Learning", value: "95%", color: "bg-blue-500" },
            { name: "Data Visualization", value: "90%", color: "bg-green-500" },
            { name: "Cloud Computing", value: "85%", color: "bg-purple-500" },
            { name: "Statistical Analysis", value: "92%", color: "bg-yellow-500" }
          ].map((skill, index) => (
            <div key={index} className="text-center group">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="stroke-gray-700"
                    strokeWidth="3"
                    fill="none"
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className={`${skill.color.replace('bg-', 'stroke-')} transition-all duration-1000 ease-out`}
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray={`${animatedSkills[skill.name] || 0}, 100`}
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-white">{skill.value}</span>
                </div>
              </div>
              <h4 className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">
                {skill.name}
              </h4>
            </div>
          ))}
        </div>

        {/* Skills Philosophy */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-red-500/10 via-transparent to-red-500/10 rounded-lg p-8 border border-red-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              Continuous Learning Philosophy
            </h3>
            <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
              In the rapidly evolving field of data analytics, I believe in staying ahead of the curve. 
              I continuously expand my skillset through hands-on projects, industry certifications, 
              and exploring emerging technologies like AI/ML, cloud-native solutions, and advanced 
              statistical methods to deliver cutting-edge insights.
            </p>
          </div>
        </div>
      </div>

      {/* Initialize skill animations */}
      <script>
        {portfolioData.skills.forEach((skill) => {
          setTimeout(() => {
            setAnimatedSkills(prev => ({
              ...prev,
              [skill.name]: parseInt(skill.value)
            }));
          }, 100);
        })}
      </script>
    </section>
  );
};

export default Skills;