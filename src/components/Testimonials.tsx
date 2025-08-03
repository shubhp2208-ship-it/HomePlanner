import React from 'react';
import { Star, Quote, ArrowLeft, ArrowRight } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Homeowner',
      location: 'Beverly Hills, CA',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'HomeTown exceeded all our expectations. From the initial design consultation to the final walkthrough, their team was professional, creative, and incredibly skilled. Our dream home became a reality!',
      project: 'Modern Villa Design'
    },
    {
      name: 'Michael Chen',
      role: 'Business Owner',
      location: 'San Francisco, CA',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'The renovation of our office space was handled with utmost professionalism. The team delivered on time, within budget, and the quality of work was exceptional. Highly recommended!',
      project: 'Office Renovation'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Interior Designer',
      location: 'Austin, TX',
      image: 'https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'Working with HomeTown was a pleasure. Their attention to detail and commitment to quality craftsmanship is evident in every aspect of their work. They truly care about their clients.',
      project: 'Luxury Interior'
    },
    {
      name: 'David Thompson',
      role: 'Real Estate Developer',
      location: 'Miami, FL',
      image: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'As a developer, I\'ve worked with many construction companies, but HomeTown stands out for their reliability, quality, and innovative approach. They consistently deliver excellence.',
      project: 'Commercial Development'
    },
    {
      name: 'Lisa Wang',
      role: 'Architect',
      location: 'Seattle, WA',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'The collaboration between our architectural firm and HomeTown was seamless. They understood our vision perfectly and executed it flawlessly. The end result was stunning.',
      project: 'Residential Complex'
    },
    {
      name: 'Robert Martinez',
      role: 'Homeowner',
      location: 'Phoenix, AZ',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'From start to finish, HomeTown provided exceptional service. Their team was responsive, professional, and delivered a beautiful home that perfectly matches our lifestyle and preferences.',
      project: 'Family Home'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span>Testimonials</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what our satisfied clients have to say about their experience with HomeTown.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
            >
              {/* Background Gradient on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-orange-50 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500"></div>
              
              {/* Quote Icon */}
              <div className="relative mb-6">
                <div className="bg-amber-100 p-3 rounded-full w-12 h-12 flex items-center justify-center group-hover:bg-amber-200 transition-colors">
                  <Quote className="h-6 w-6 text-amber-600" />
                </div>
              </div>

              {/* Rating */}
              <div className="relative flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-amber-400 fill-current" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="relative text-slate-600 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Project Tag */}
              <div className="relative mb-4">
                <span className="inline-block bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">
                  {testimonial.project}
                </span>
              </div>

              {/* Author Info */}
              <div className="relative flex items-center">
                <div className="relative">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4 ring-2 ring-gray-100 group-hover:ring-amber-200 transition-colors"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                </div>
                <div>
                  <div className="font-bold text-slate-800 group-hover:text-slate-900 transition-colors">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-slate-500">
                    {testimonial.role} • {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl blur opacity-20"></div>
          <div className="relative bg-white rounded-3xl p-12 shadow-2xl border border-gray-100">
            <div className="text-center max-w-3xl mx-auto">
              <h3 className="text-4xl font-bold text-slate-800 mb-6">
                Ready to Join Our Happy Clients?
              </h3>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Let's discuss your project and create something amazing together. Get started with a free consultation today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#contact"
                  className="group bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transition-all duration-200 inline-flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <span className="relative z-10">Start Your Project Today</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-xl blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
                </a>
                <a
                  href="#portfolio"
                  className="border-2 border-slate-300 text-slate-700 px-8 py-4 rounded-xl font-semibold hover:border-amber-600 hover:text-amber-600 transition-all duration-200 inline-flex items-center justify-center"
                >
                  View Our Portfolio
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;