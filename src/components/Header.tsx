import React, { useState, useEffect, useRef } from 'react';
import { Home, Menu, X, Phone, ChevronDown, Sparkles } from 'lucide-react';
import Login from './Login';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target?.closest('.dropdown-container')) {
        setActiveDropdown(null);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('click', handleClickOutside);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  type MegaMenuItem = {
    icon: string;
    description: string;
    categories: {
      title: string;
      badge?: string | null;
      items: {
        name: string;
        href: string;
        description: string;
        icon: string;
      }[];
    }[];
  };

  const megaMenuData: Record<string, MegaMenuItem> = {
    'Architecture': {
      icon: '🏗️',
      description: 'Professional architectural design services',
      categories: [
        {
          title: 'House Plans',
          badge: 'Popular',
          items: [
            { name: '20x40 Plans', href: '/plans/20x40', description: 'Compact family homes', icon: '🏠' },
            { name: '40x60 Plans', href: '/plans/40x60', description: 'Spacious luxury homes', icon: '🏡' },
            { name: '45x55 Plans', href: '/plans/45x55', description: 'Premium villa designs', icon: '🏘️' }
          ]
        },
        {
          title: 'Room Design',
          badge: 'New',
          items: [
            { name: 'Bedroom Design', href: '/rooms/bedroom', description: 'Comfortable living spaces', icon: '🛏️' },
            { name: 'Kitchen Design', href: '/rooms/kitchen', description: 'Modern cooking spaces', icon: '🍳' },
            { name: 'Cafe Design', href: '/rooms/cafe', description: 'Commercial spaces', icon: '☕' }
          ]
        }
      ]
    },
    'Interior': {
      icon: '🎨',
      description: 'Transform your space with stunning interiors',
      categories: [
        {
          title: 'Design Services',
          badge: 'Premium',
          items: [
            { name: 'Living Room', href: '/interior/living-room', description: 'Elegant entertainment spaces', icon: '🛋️' },
            { name: 'Bedroom Interior', href: '/interior/bedroom-design', description: 'Peaceful retreat designs', icon: '🛌' },
            { name: 'Kitchen Interior', href: '/interior/kitchen-interior', description: 'Functional cooking spaces', icon: '🏠' },
            { name: 'Bathroom Design', href: '/interior/bathroom-design', description: 'Luxurious bath spaces', icon: '🚿' }
          ]
        },
        {
          title: 'Custom Furniture',
          badge: 'Trending',
          items: [
            { name: 'Custom Furniture', href: '/furniture/custom', description: 'Bespoke furniture solutions', icon: '🪑' },
            { name: 'Modular Kitchen', href: '/furniture/modular-kitchen', description: 'Smart kitchen solutions', icon: '🏠' },
            { name: 'Wardrobes', href: '/furniture/wardrobes', description: 'Storage solutions', icon: '👔' },
            { name: 'Storage Solutions', href: '/furniture/storage', description: 'Organized living', icon: '📦' }
          ]
        }
      ]
    },
    'Construction': {
      icon: '🏢',
      description: 'End-to-end construction management',
      categories: [
        {
          title: 'Civil Work',
          badge: 'Certified',
          items: [
            { name: 'Civil Engineering', href: '/construction/civil-work', description: 'Foundation & structure', icon: '⚡' },
            { name: 'Land Surveying', href: '/construction/surveying', description: 'Accurate site mapping', icon: '📐' },
            { name: 'Structural Design', href: '/construction/engineering', description: 'Safe & durable structures', icon: '🔧' },
            { name: 'RCC Construction', href: '/construction/rcc-work', description: 'Reinforced concrete work', icon: '🏗️' }
          ]
        },
        {
          title: 'Specialist Services',
          badge: 'Expert',
          items: [
            { name: 'Electrical Work', href: '/specialists/electrician', description: 'Power & lighting systems', icon: '⚡' },
            { name: 'Plumbing Services', href: '/specialists/plumbing', description: 'Water & drainage systems', icon: '🔧' },
            { name: 'Painting & Finishing', href: '/specialists/painting', description: 'Interior & exterior finishes', icon: '🎨' },
            { name: 'Landscaping', href: '/specialists/landscaping', description: 'Garden & outdoor spaces', icon: '🌱' }
          ]
        },
        {
          title: 'Professional Services',
          badge: 'Trusted',
          items: [
            { name: 'Architect Consultation', href: '/services/architect', description: 'Expert design guidance', icon: '👨‍💼' },
            { name: 'General Contractors', href: '/services/contractors', description: 'Complete project management', icon: '👷' },
            { name: 'Solar Solutions', href: '/services/solar-concrete', description: 'Sustainable energy systems', icon: '☀️' },
            { name: 'Structural Engineering', href: '/services/structural-work', description: 'Advanced structural solutions', icon: '🏗️' }
          ]
        }
      ]
    },
    'Design Ideas': {
      icon: '💡',
      description: 'Innovative design concepts and solutions',
      categories: [
        {
          title: 'Technical Design',
          badge: 'Advanced',
          items: [
            { name: 'Engineering Drawings', href: '/design/engineering-drawing', description: 'Precise technical blueprints', icon: '📐' },
            { name: 'Structural Architecture', href: '/design/structural-architecture', description: 'Complex structural designs', icon: '🏗️' },
            { name: '3D Modeling', href: '/design/3d-modeling', description: 'Realistic 3D visualizations', icon: '🖥️' },
            { name: 'Blueprint Design', href: '/design/blueprint-design', description: 'Detailed construction plans', icon: '📋' }
          ]
        },
        {
          title: 'Creative Solutions',
          badge: 'Innovative',
          items: [
            { name: 'Concept Development', href: '/design/concept-design', description: 'Creative design concepts', icon: '💭' },
            { name: 'Space Planning', href: '/design/space-planning', description: 'Optimal space utilization', icon: '📏' },
            { name: 'Color Consultation', href: '/design/color-schemes', description: 'Professional color palettes', icon: '🎨' },
            { name: 'Material Selection', href: '/design/material-selection', description: 'Premium material choices', icon: '🧱' }
          ]
        }
      ]
    },
    'Other Services': {
      icon: '🛠️',
      description: 'Comprehensive support and marketplace',
      categories: [
        {
          title: 'Marketplace',
          badge: 'Connect',
          items: [
            { name: 'Buy & Sell Properties', href: '/marketplace/buy-sell', description: 'Property transactions', icon: '🏠' },
            { name: 'Contractor Network', href: '/marketplace/contractors', description: 'Verified professionals', icon: '👥' },
            { name: 'Labor Services', href: '/marketplace/labor', description: 'Skilled workforce', icon: '👷' },
            { name: 'Material Supply', href: '/marketplace/materials', description: 'Quality construction materials', icon: '🧱' }
          ]
        },
        {
          title: 'Support Services',
          badge: '24/7',
          items: [
            { name: 'Project Management', href: '/support/project-management', description: 'End-to-end project oversight', icon: '📊' },
            { name: 'Quality Control', href: '/support/quality-control', description: 'Rigorous quality assurance', icon: '✅' },
            { name: 'Maintenance Services', href: '/support/maintenance', description: 'Ongoing property maintenance', icon: '🔧' },
            { name: 'Expert Consultation', href: '/support/consultation', description: 'Professional guidance', icon: '💬' }
          ]
        }
      ]
    },
    'More': {
      icon: '⚙️',
      description: 'Tools, community, and additional resources',
      categories: [
        {
          title: 'Digital Tools',
          badge: 'Smart',
          items: [
            { name: 'Cost Calculator', href: '/tools/cost-calculator', description: 'Accurate project estimates', icon: '🧮' },
            { name: 'Project Planner', href: '/tools/project-planner', description: 'Timeline management', icon: '📅' },
            { name: 'Material Calculator', href: '/tools/material-calculator', description: 'Material quantity estimates', icon: '📐' },
            { name: 'Design Tools', href: '/tools/design-tools', description: 'Professional design software', icon: '🎨' }
          ]
        },
        {
          title: 'Community',
          badge: 'Growing',
          items: [
            { name: 'Referral Program', href: '/community/refer-friend', description: 'Earn rewards for referrals', icon: '🎁' },
            { name: 'Partnership Program', href: '/community/partner', description: 'Business collaboration', icon: '🤝' },
            { name: 'Career Opportunities', href: '/community/career', description: 'Join our team', icon: '💼' },
            { name: 'Success Stories', href: '/community/success-stories', description: 'Client testimonials', icon: '⭐' }
          ]
        }
      ]
    }
  };

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'Architecture', href: '#architecture', hasDropdown: true },
    { name: 'Interior', href: '#interior', hasDropdown: true },
    { name: 'Construction', href: '#construction', hasDropdown: true },
    { name: 'Design Ideas', href: '#design-ideas', hasDropdown: true },
    { name: 'Other Services', href: '#other-services', hasDropdown: true },
    { name: 'More', href: '#more', hasDropdown: true },
  ];

  const handleMouseEnter = (itemName: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (megaMenuData[itemName as keyof typeof megaMenuData]) {
      setActiveDropdown(itemName);
    }
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const handleDropdownMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const getBadgeColor = (badge: string | null | undefined): string => {
    const colors = {
      'Popular': 'bg-blue-500/20 text-blue-300 border-blue-400/30',
      'New': 'bg-green-500/20 text-green-300 border-green-400/30',
      'Premium': 'bg-purple-500/20 text-purple-300 border-purple-400/30',
      'Trending': 'bg-pink-500/20 text-pink-300 border-pink-400/30',
      'Certified': 'bg-orange-500/20 text-orange-300 border-orange-400/30',
      'Expert': 'bg-red-500/20 text-red-300 border-red-400/30',
      'Trusted': 'bg-teal-500/20 text-teal-300 border-teal-400/30',
      'Advanced': 'bg-indigo-500/20 text-indigo-300 border-indigo-400/30',
      'Innovative': 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30',
      'Connect': 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30',
      '24/7': 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
      'Smart': 'bg-violet-500/20 text-violet-300 border-violet-400/30',
      'Growing': 'bg-rose-500/20 text-rose-300 border-rose-400/30'
    };
    return colors[badge as keyof typeof colors] || 'bg-gray-500/20 text-gray-300 border-gray-400/30';
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 w-full ${
      isScrolled 
        ? 'bg-slate-900 shadow-2xl border-b border-gray-700/50' 
        : 'bg-slate-900 shadow-xl'
    }`}>
      <div className="max-w-full mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 group">
            <div className="relative h-40 w-40 rounded-xl overflow-hidden shadow-lg">
              <img
                src="/image.png"
                alt="HomeTown Logo"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <Home className="h-8 w-8 text-blue-400 hidden" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative dropdown-container"
                onMouseEnter={() => handleMouseEnter(item.name)}
                onMouseLeave={handleMouseLeave}
              >
                <a
                  href={item.href}
                  className={`relative px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center space-x-1 tracking-wide ${
                    activeDropdown === item.name
                      ? 'text-white bg-blue-600/30'
                      : 'text-gray-100 hover:text-white hover:bg-blue-600/20'
                  }`}
                >
                  <span>{item.name}</span>
                  {item.hasDropdown && (
                    <ChevronDown className={`h-3 w-3 transition-all duration-300 ${
                      activeDropdown === item.name ? 'rotate-180 text-blue-400' : 'text-gray-400'
                    }`} />
                  )}
                </a>

                {/* Mega Menu - Dynamic Width */}
                {item.hasDropdown && activeDropdown === item.name && megaMenuData[item.name] && (
                  <div 
                    className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-gray-900 rounded-xl shadow-2xl border border-gray-700/50 p-4 animate-in slide-in-from-top-2 duration-300 ${
                      megaMenuData[item.name].categories.length === 1 ? 'min-w-[300px] max-w-md' :
                      megaMenuData[item.name].categories.length === 2 ? 'min-w-[500px] max-w-2xl' :
                      megaMenuData[item.name].categories.length === 3 ? 'min-w-[650px] max-w-4xl' :
                      'min-w-[800px] max-w-6xl'
                    }`}
                    onMouseEnter={handleDropdownMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="relative z-10">
                      {/* Header Section */}
                      <div className="mb-4 pb-2 border-b border-gray-700/50">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-lg">{megaMenuData[item.name].icon}</span>
                          <h3 className="text-base font-bold text-white">
                            {item.name}
                          </h3>
                        </div>
                        <p className="text-gray-300 text-xs">
                          {megaMenuData[item.name].description}
                        </p>
                      </div>

                      {/* Categories Grid - Dynamic Layout */}
                      <div className={`grid gap-4 mb-3 ${
                        megaMenuData[item.name].categories.length === 1 ? 'grid-cols-1' :
                        megaMenuData[item.name].categories.length === 2 ? 'grid-cols-1 lg:grid-cols-2' :
                        megaMenuData[item.name].categories.length === 3 ? 'grid-cols-1 lg:grid-cols-2 xl:grid-cols-3' :
                        'grid-cols-1 lg:grid-cols-2 xl:grid-cols-4'
                      }`}>
                        {megaMenuData[item.name].categories.map((category, idx) => (
                          <div key={idx} className="space-y-2">
                            {/* Category Header */}
                            <div className="relative">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-xs font-bold text-white tracking-wide">
                                  {category.title}
                                </h4>
                                {category.badge && (
                                  <span className={`text-xs px-1.5 py-0.5 rounded font-medium border ${getBadgeColor(category.badge)}`}>
                                    {category.badge}
                                  </span>
                                )}
                              </div>
                              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-cyan-500/50 rounded-full"></div>
                            </div>
                            
                            {/* Menu Items */}
                            <ul className="space-y-0.5">
                              {category.items.map((subItem, subIdx) => (
                                <li key={subIdx}>
                                  <a 
                                    href={subItem.href} 
                                    className="relative text-xs font-semibold text-gray-300 hover:text-white px-2 py-1.5 rounded transition-all duration-300 block tracking-wide bg-gray-800/30 hover:bg-gray-700/50 border border-gray-700/30"
                                  >
                                    {/* Content */}
                                    <div className="flex items-center space-x-1.5">
                                      <span className="text-xs">{subItem.icon}</span>
                                      <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                          <span className="font-semibold text-xs">{subItem.name}</span>
                                          <ChevronDown className="h-2.5 w-2.5 opacity-50 transform rotate-[-90deg]" />
                                        </div>
                                        <p className="text-xs text-gray-400 mt-0.5 leading-tight">
                                          {subItem.description}
                                        </p>
                                      </div>
                                    </div>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      
                      {/* Footer Section */}
                      <div className="pt-2 border-t border-gray-700/50">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="flex space-x-1">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
                              <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                              <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                            </div>
                            <span className="text-xs font-medium text-gray-300 tracking-wide">
                              Explore all {item.name.toLowerCase()} services
                            </span>
                          </div>
                          <a 
                            href="#view-all" 
                            className="flex items-center space-x-1 text-xs font-bold text-blue-400 hover:text-purple-400 transition-colors duration-300 px-2 py-1 rounded bg-blue-500/10 hover:bg-purple-500/10 tracking-wide group"
                          >
                            <span>View All</span>
                            <ChevronDown className="h-3 w-3 transform rotate-[-90deg] group-hover:translate-x-0.5 transition-transform duration-300" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center space-x-2">
            {/* AI Consult Button */}
            <a 
              href="#ai-consult" 
              className="flex items-center space-x-2 px-3 py-2 rounded-lg font-semibold text-gray-100 hover:text-white transition-all duration-300 hover:bg-green-600/20"
            >
              <Sparkles className="h-4 w-4 text-green-400" />
              <span className="text-sm">AI Consult</span>
              <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full font-bold">
                30 sec
              </span>
            </a>

            {/* Login Button */}
            <a 
              onClick={() => setIsLoginOpen(true)}
              className="px-3 py-2 rounded-lg font-semibold text-gray-100 hover:text-white transition-all duration-300 hover:bg-purple-600/20"
            >
              <span className="text-sm">LOGIN</span>
            </a>

            {/* Call Button */}
            <a 
              href="tel:+15551234567" 
              className="flex items-center space-x-2 px-3 py-2 rounded-lg font-semibold text-gray-100 hover:text-white transition-all duration-300 hover:bg-orange-600/20"
            >
              <Phone className="h-4 w-4" />
              <span className="text-sm">Call Now</span>
            </a>

            {/* CTA Button */}
            <a 
              href="#contact" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span className="text-sm">Get Quote</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden relative p-3 rounded-xl group" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="absolute inset-0 bg-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
            {isMenuOpen ? 
              <X className="h-6 w-6 text-white transition-transform duration-300 group-hover:rotate-90 relative z-10" /> : 
              <Menu className="h-6 w-6 text-white transition-transform duration-300 group-hover:scale-110 relative z-10" />
            }
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-slate-900 border-t border-gray-700/50 shadow-2xl max-h-[80vh] overflow-y-auto w-full">
            <div className="px-4 py-6 space-y-2">
              {navigation.map((item) => (
                <div key={item.name} className="space-y-2">
                  <a 
                    href={item.href} 
                    className="block px-4 py-3 rounded-lg text-gray-100 hover:text-white hover:bg-blue-600/20 font-semibold transition-all duration-300 text-base tracking-wide" 
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="flex items-center justify-between">
                      <span>{item.name}</span>
                      {item.hasDropdown && <ChevronDown className="h-4 w-4 text-gray-400" />}
                    </div>
                  </a>
                  
                  {item.hasDropdown && megaMenuData[item.name] && (
                    <div className="ml-6 mt-3 space-y-3 relative">
                      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500 rounded-full"></div>
                      
                      <div className="pl-6 space-y-3">
                        {megaMenuData[item.name].categories.map((category, idx) => (
                          <div key={idx} className="space-y-2">
                            <div className="relative">
                              <div className="flex items-center justify-between">
                                <div className="text-sm font-bold text-blue-300 uppercase tracking-widest">
                                  {category.title}
                                </div>
                                {category.badge && (
                                  <span className={`text-xs px-2 py-1 rounded-full font-medium border ${getBadgeColor(category.badge)}`}>
                                    {category.badge}
                                  </span>
                                )}
                              </div>
                            </div>
                            
                            <div className="space-y-1">
                              {category.items.map((subItem, subIdx) => (
                                <a 
                                  key={subIdx} 
                                  href={subItem.href} 
                                  className="relative block px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white rounded-lg transition-all duration-300 tracking-wide bg-gray-800/30 hover:bg-gray-700/50" 
                                  onClick={() => setIsMenuOpen(false)}
                                >
                                  <div className="flex items-center space-x-2">
                                    <span className="text-base">{subItem.icon}</span>
                                    <div className="flex-1">
                                      <div className="flex items-center justify-between">
                                        <span className="font-semibold">{subItem.name}</span>
                                        <ChevronDown className="h-3 w-3 opacity-50 transform rotate-[-90deg]" />
                                      </div>
                                      <p className="text-xs text-gray-400 mt-0.5">
                                        {subItem.description}
                                      </p>
                                    </div>
                                  </div>
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              <div className="pt-4 space-y-3 border-t border-gray-700/50">
                <a 
                  href="#ai-consult" 
                  className="flex items-center justify-between px-4 py-3 text-gray-100 hover:text-white hover:bg-green-600/20 rounded-lg transition-all duration-300 font-semibold tracking-wide" 
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center space-x-2">
                    <Sparkles className="h-4 w-4 text-green-400" />
                    <span>AI Consult</span>
                  </div>
                  <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full font-bold">30 sec</span>
                </a>
                <a 
                  onClick={() => setIsLoginOpen(true)}
                  className="block px-4 py-3 text-gray-100 hover:text-white hover:bg-purple-600/20 rounded-lg transition-all duration-300 font-semibold tracking-widest" 
                  onClick={() => setIsMenuOpen(false)}
                >
                  LOGIN
                </a>
                <a 
                  href="tel:+15551234567" 
                  className="flex items-center justify-center space-x-2 px-4 py-3 text-gray-100 hover:text-white hover:bg-orange-600/20 rounded-lg transition-all duration-300 font-semibold tracking-wide" 
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
                <a 
                  href="#contact" 
                  className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-semibold text-center transition-all duration-300 shadow-lg hover:shadow-xl tracking-widest" 
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>Get Quote</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Login Modal */}
      <Login isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </header>
  );
};

export default Header;