import React, { useState } from 'react';
import { ExternalLink, ArrowRight, MapPin, Ruler } from 'lucide-react';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Projects', count: 24 },
    { id: 'residential', name: 'Residential', count: 12 },
    { id: 'commercial', name: 'Commercial', count: 6 },
    { id: 'renovation', name: 'Renovation', count: 4 },
    { id: 'interior', name: 'Interior', count: 8 }
  ];

  const projects = [
    {
      id: 1,
      title: 'Modern Villa Design',
      category: 'residential',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Contemporary villa with minimalist architecture and sustainable features',
      area: '3,500 sq ft',
      location: 'Beverly Hills, CA',
      year: '2024',
      tags: ['Modern', 'Sustainable', 'Luxury']
    },
    {
      id: 2,
      title: 'Luxury Apartment Interior',
      category: 'interior',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Elegant interior design with premium materials and smart home integration',
      area: '2,200 sq ft',
      location: 'Manhattan, NY',
      year: '2024',
      tags: ['Luxury', 'Smart Home', 'Modern']
    },
    {
      id: 3,
      title: 'Office Building Renovation',
      category: 'commercial',
      image: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Complete renovation of a corporate office space with modern amenities',
      area: '15,000 sq ft',
      location: 'Downtown, Chicago',
      year: '2023',
      tags: ['Commercial', 'Renovation', 'Modern']
    },
    {
      id: 4,
      title: 'Family Home Makeover',
      category: 'renovation',
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Complete home renovation with open floor plan and modern kitchen',
      area: '2,800 sq ft',
      location: 'Suburban, Austin',
      year: '2023',
      tags: ['Family', 'Renovation', 'Open Plan']
    },
    {
      id: 5,
      title: 'Eco-Friendly Residence',
      category: 'residential',
      image: 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Sustainable home design with solar panels and green building materials',
      area: '2,900 sq ft',
      location: 'Portland, OR',
      year: '2024',
      tags: ['Eco-Friendly', 'Solar', 'Sustainable']
    },
    {
      id: 6,
      title: 'Restaurant Interior',
      category: 'commercial',
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Warm and inviting restaurant interior with custom lighting and furniture',
      area: '4,200 sq ft',
      location: 'San Francisco, CA',
      year: '2023',
      tags: ['Restaurant', 'Custom', 'Lighting']
    }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <span>Our Work</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Our Portfolio
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Explore our diverse range of completed projects that showcase our expertise, creativity, and commitment to excellence in every detail.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`group relative px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg transform scale-105'
                  : 'bg-white text-slate-700 hover:bg-amber-50 hover:text-amber-600 shadow-md hover:shadow-lg'
              }`}
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>{category.name}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  selectedCategory === category.id
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-100 text-gray-600 group-hover:bg-amber-100 group-hover:text-amber-700'
                }`}>
                  {category.count}
                </span>
              </span>
              {selectedCategory === category.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full blur opacity-50"></div>
              )}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Overlay Content */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white/90 backdrop-blur-sm text-slate-800 p-4 rounded-full hover:bg-white transition-colors shadow-lg">
                    <ExternalLink className="h-6 w-6" />
                  </button>
                </div>

                {/* Year Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-slate-800">
                  {project.year}
                </div>

                {/* Tags */}
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.tags.slice(0, 2).map((tag, index) => (
                    <span key={index} className="bg-white/90 backdrop-blur-sm text-xs px-2 py-1 rounded-full text-slate-700 font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-amber-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Ruler className="h-4 w-4" />
                    <span>{project.area}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{project.location}</span>
                  </div>
                </div>
                
                <button className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transition-all duration-200 flex items-center justify-center group/btn">
                  View Details
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center">
          <button className="group relative bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            <span className="relative z-10 flex items-center">
              Load More Projects
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-xl blur opacity-0 group-hover:opacity-50 transition-opacity"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;