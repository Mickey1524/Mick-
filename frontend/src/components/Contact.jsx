import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Calendar, ExternalLink } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { portfolioData } from '../mock';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you within 24 hours.",
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: portfolioData.personal.email,
      link: `mailto:${portfolioData.personal.email}`,
      color: "text-red-500",
      bgColor: "bg-red-500/20"
    },
    {
      icon: Phone,
      title: "Phone",
      value: portfolioData.personal.phone,
      link: `tel:${portfolioData.personal.phone}`,
      color: "text-blue-500",
      bgColor: "bg-blue-500/20"
    },
    {
      icon: MapPin,
      title: "Location",
      value: portfolioData.personal.location,
      subtitle: portfolioData.personal.relocate,
      color: "text-green-500",
      bgColor: "bg-green-500/20"
    },
    {
      icon: Calendar,
      title: "Availability",
      value: "Available Now",
      subtitle: "Open for opportunities",
      color: "text-purple-500",
      bgColor: "bg-purple-500/20"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Get In <span className="text-red-500">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-red-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-xl text-gray-400 max-w-3xl mx-auto">
            Ready to transform your data challenges into competitive advantages? Let's discuss your next project.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Contact Methods */}
            <div className="space-y-6">
              {contactMethods.map((method, index) => {
                const IconComponent = method.icon;
                return (
                  <Card key={index} className="bg-gray-900 border-gray-700 hover:border-red-500/50 transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className={`p-3 ${method.bgColor} rounded-full group-hover:scale-110 transition-transform`}>
                          <IconComponent className={`w-6 h-6 ${method.color}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-white mb-1">{method.title}</h3>
                          {method.link ? (
                            <a 
                              href={method.link}
                              className="text-gray-300 hover:text-red-400 transition-colors"
                            >
                              {method.value}
                            </a>
                          ) : (
                            <p className="text-gray-300">{method.value}</p>
                          )}
                          {method.subtitle && (
                            <p className="text-sm text-gray-500">{method.subtitle}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white">Quick Actions</h3>
              
              <div className="space-y-3">
                <Button
                  onClick={() => window.open(`mailto:${portfolioData.personal.email}`)}
                  className="w-full bg-red-500 hover:bg-red-600 text-white justify-start"
                >
                  <Mail className="w-5 h-5 mr-3" />
                  Send Email Directly
                </Button>
                
                <Button
                  onClick={() => window.open(`tel:${portfolioData.personal.phone}`)}
                  variant="outline"
                  className="w-full border-gray-600 text-gray-300 hover:border-red-500 hover:text-red-400 justify-start"
                >
                  <Phone className="w-5 h-5 mr-3" />
                  Schedule a Call
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full border-gray-600 text-gray-300 hover:border-red-500 hover:text-red-400 justify-start"
                >
                  <ExternalLink className="w-5 h-5 mr-3" />
                  Connect on LinkedIn
                </Button>
              </div>
            </div>

            {/* Availability Status */}
            <div className="bg-gradient-to-r from-green-500/10 to-transparent rounded-lg p-6 border border-green-500/20">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-semibold">Currently Available</span>
              </div>
              <p className="text-gray-300 text-sm">
                Open to full-time opportunities, contract work, and consulting projects. 
                Available for remote work or relocation within the US.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Card className="bg-gray-900 border-gray-700">
              <CardContent className="p-8">
                <div className="flex items-center space-x-3 mb-8">
                  <MessageCircle className="w-6 h-6 text-red-500" />
                  <h3 className="text-2xl font-bold text-white">Send a Message</h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name & Email Row */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your Name"
                        required
                        className="bg-black/50 border-gray-600 text-white placeholder-gray-400 focus:border-red-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        required
                        className="bg-black/50 border-gray-600 text-white placeholder-gray-400 focus:border-red-500"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Subject *
                    </label>
                    <Input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Project Inquiry / Job Opportunity / Consultation"
                      required
                      className="bg-black/50 border-gray-600 text-white placeholder-gray-400 focus:border-red-500"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Message *
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your project, requirements, or how I can help you..."
                      rows={6}
                      required
                      className="bg-black/50 border-gray-600 text-white placeholder-gray-400 focus:border-red-500 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-3 text-lg font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Sending...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </div>
                    )}
                  </Button>
                </form>

                <div className="mt-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                  <p className="text-sm text-gray-400">
                    <strong className="text-gray-300">Response Time:</strong> I typically respond within 24 hours. 
                    For urgent inquiries, please call directly at {portfolioData.personal.phone}.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;