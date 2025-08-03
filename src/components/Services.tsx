import React from 'react';
import { Home, Palette, Hammer, Zap, Shield, Headphones, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Home,
      title: 'Architectural Design',
      description: 'Custom home designs that blend functionality with aesthetic appeal, tailored to your lifestyle and preferences.',
      features: ['3D Visualization', 'Custom Floor Plans', 'Sustainable Design'],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      bgImage: 'https://plus.unsplash.com/premium_photo-1680281936372-109b61c70b4f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGFyY2hpdGVjdHVyZSUyMGRlc2dpbnxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      icon: Palette,
      title: 'Interior Design',
      description: 'Complete interior solutions that transform spaces into beautiful, functional environments.',
      features: ['Color Consultation', 'Furniture Selection', 'Lighting Design'],
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      bgImage: 'https://media.istockphoto.com/id/2184124370/photo/modern-living-room-interior-with-stylish-furniture-and-elegant-decor.webp?a=1&b=1&s=612x612&w=0&k=20&c=q6dbIkZebfy4U7w06Yig1cVEKmCQgzcxRSJlVSWvfQI='
    },
    {
      icon: Hammer,
      title: 'Construction Services',
      description: 'Professional construction with quality materials and skilled craftsmanship for lasting results.',
      features: ['Project Management', 'Quality Control', 'Timely Delivery'],
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      bgImage: 'https://media.istockphoto.com/id/1211217584/photo/construction-worker-pour-cement-for-sidewalk-in-new-residential-home.webp?a=1&b=1&s=612x612&w=0&k=20&c=XIFkPe-uAabz8jqnq5y-NbwFiqAoHktHXn_uEkxbwzw='
    },
    {
      icon: Zap,
      title: 'Smart Home Integration',
      description: 'Modern smart home solutions for enhanced comfort, security, and energy efficiency.',
      features: ['Home Automation', 'Security Systems', 'Energy Management'],
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      bgImage: 'https://plus.unsplash.com/premium_photo-1728776080545-0f160cfd35c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c21hcnQlMjBob21lJTIwaW50ZWdyYXRpb258ZW58MHx8MHx8fDA%3D'
    },
    {
      icon: Shield,
      title: 'Renovation & Remodeling',
      description: 'Transform existing spaces with expert renovation services that add value and functionality.',
      features: ['Kitchen Remodeling', 'Bathroom Renovation', 'Space Optimization'],
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      bgImage: 'https://media.istockphoto.com/id/1412401494/photo/modern-kitchen-in-luxury-home.webp?a=1&b=1&s=612x612&w=0&k=20&c=78qPvUUvnjvDj4q3HZ9t6LsRf9DLL9u17VnhKZYnaBc='
    },
    {
      icon: Headphones,
      title: 'Consultation & Support',
      description: 'Expert guidance throughout your project with dedicated support and professional advice.',
      features: ['24/7 Support', 'Expert Consultation', 'Project Planning'],
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      bgImage: 'https://media.istockphoto.com/id/1059088660/photo/well-ensure-your-query-gets-answered.webp?a=1&b=1&s=612x612&w=0&k=20&c=qYu5L5UMEWiQpsVHkRySD8oUHGnQs9_gvXTLmrQPF4o='
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-0">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <span>Our Expertise</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            From concept to completion, we offer comprehensive services to bring your dream home to life with unmatched quality and attention to detail.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
            >
              {/* Background Image - Always Visible */}
              <div className="absolute inset-0">
                <img 
                  src={service.bgImage} 
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
              </div>

              {/* Background Gradient on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
              
              {/* Content Container */}
              <div className="relative p-8 text-white">
                {/* Icon */}
                <div className="relative mb-6">
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-30 rounded-2xl blur transition-opacity duration-300`}></div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-200 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-300">
                      <div className={`w-2 h-2 bg-white rounded-full mr-3 flex-shrink-0`}></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Learn More Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center text-sm font-semibold text-white hover:text-gray-200 group-hover:translate-x-1 transition-all duration-200 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg"
                >
                  Learn More
                  <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl blur opacity-20"></div>
          <div className="relative bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl p-12 text-white text-center shadow-2xl">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-4xl font-bold mb-6">
                Ready to Start Your Project?
              </h3>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Get a free consultation and detailed quote for your dream home. Our experts are ready to bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#contact"
                  className="bg-white text-amber-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 inline-flex items-center justify-center group shadow-lg"
                >
                  Get Free Quote
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#portfolio"
                  className="border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:border-white hover:bg-white/10 transition-all duration-200 inline-flex items-center justify-center"
                >
                  View Our Work
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;