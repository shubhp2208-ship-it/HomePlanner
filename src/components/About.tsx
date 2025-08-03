import React from 'react';
import { CheckCircle, Users, Target, Heart, Award, TrendingUp } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for perfection in every detail, ensuring the highest quality in all our projects.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work closely with our clients to understand their vision and bring it to life.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Our love for design and construction drives us to create exceptional homes.',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: CheckCircle,
      title: 'Integrity',
      description: 'We believe in honest communication and transparent processes throughout every project.',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const stats = [
    { number: '500+', label: 'Projects Completed', icon: Award },
    { number: '15+', label: 'Years Experience', icon: TrendingUp },
    { number: '50+', label: 'Team Members', icon: Users },
    { number: '98%', label: 'Client Satisfaction', icon: Heart }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <span>About Us</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
                About HomeTown
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed mb-6">
                With over 15 years of experience in the construction and design industry, HomeTown has established itself as a trusted partner for homeowners seeking exceptional quality and service.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Our team of skilled architects, designers, and builders work together to create homes that not only meet your functional needs but also reflect your personal style and enhance your quality of life.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div key={index} className="group p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-300">
                  <div className="relative mb-4">
                    <div className={`bg-gradient-to-r ${value.color} p-3 rounded-xl w-12 h-12 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <value.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className={`absolute inset-0 bg-gradient-to-r ${value.color} rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            {/* Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl blur opacity-20"></div>
              <img
                src="https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our team at work"
                className="relative w-full h-96 object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-2xl">
                <div className="text-center">
                  <div className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">15+</div>
                  <div className="text-sm text-slate-600 font-medium">Years of Excellence</div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl blur opacity-10"></div>
              <div className="relative bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl p-8 text-white shadow-2xl">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center group">
                      <div className="flex items-center justify-center mb-3">
                        <div className="bg-white/20 p-3 rounded-full group-hover:bg-white/30 transition-colors">
                          <stat.icon className="h-6 w-6 text-white" />
                        </div>
                      </div>
                      <div className="text-3xl font-bold mb-2">{stat.number}</div>
                      <div className="text-sm opacity-90">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-24">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-100 to-gray-100 rounded-3xl"></div>
            <div className="relative bg-gradient-to-r from-slate-50 to-gray-50 rounded-3xl p-12 text-center shadow-lg">
              <div className="max-w-4xl mx-auto">
                <h3 className="text-4xl font-bold text-slate-800 mb-6">
                  Our Mission
                </h3>
                <p className="text-xl text-slate-600 leading-relaxed">
                  To create exceptional homes that inspire and endure, while providing our clients with an outstanding experience through innovative design, superior craftsmanship, and personalized service that exceeds expectations at every step of the journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;