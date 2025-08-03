import React, { useState } from 'react';
import { Search, X, Home, Ruler, Compass, MapPin } from 'lucide-react';

const ArchitectureDesign = () => {
  const [formData, setFormData] = useState({
    minPlotArea: '',
    maxPlotArea: '',
    floors: '',
    direction: ''
  });

  const [selectedFloors, setSelectedFloors] = useState<string>('');
  const [selectedDirection, setSelectedDirection] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFloorSelect = (floor: string) => {
    setSelectedFloors(floor);
    setFormData(prev => ({
      ...prev,
      floors: floor
    }));
  };

  const handleDirectionSelect = (direction: string) => {
    setSelectedDirection(direction);
    setFormData(prev => ({
      ...prev,
      direction: direction
    }));
  };

  const handleClear = () => {
    setFormData({
      minPlotArea: '',
      maxPlotArea: '',
      floors: '',
      direction: ''
    });
    setSelectedFloors('');
    setSelectedDirection('');
  };

  const handleSearch = () => {
    console.log('Search with filters:', formData);
    // Handle search functionality here
  };

  const floorOptions = ['1', '2', '3', '4', '5+'];
  const directionOptions = [
    'North', 'South', 'East', 'West', 
    'North East', 'North West', 'South East', 'South West'
  ];

  return (
    <section id="architecture-design" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Home className="h-4 w-4" />
            <span>Architecture Design</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Find Your Perfect Design
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Search through our extensive collection of architectural designs based on your specific requirements and preferences.
          </p>
        </div>

        {/* Search Form */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Clear Button */}
            <div className="bg-gray-100 px-6 py-4 border-b border-gray-200">
              <button
                onClick={handleClear}
                className="inline-flex items-center space-x-2 bg-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors"
              >
                <X className="h-4 w-4" />
                <span>Clear</span>
              </button>
            </div>

            <div className="p-8">
              {/* Search by Dimension */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                  <Ruler className="h-5 w-5 mr-2 text-blue-600" />
                  SEARCH BY DIMENSION
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      Min plot area | sqft
                    </label>
                    <input
                      type="number"
                      name="minPlotArea"
                      value={formData.minPlotArea}
                      onChange={handleInputChange}
                      placeholder="26"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      max plot area | sqft
                    </label>
                    <input
                      type="number"
                      name="maxPlotArea"
                      value={formData.maxPlotArea}
                      onChange={handleInputChange}
                      placeholder="50"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Floors */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                  <Home className="h-5 w-5 mr-2 text-blue-600" />
                  FLOORS
                </h3>
                <div className="flex flex-wrap gap-3">
                  {floorOptions.map((floor) => (
                    <button
                      key={floor}
                      onClick={() => handleFloorSelect(floor)}
                      className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                        selectedFloors === floor
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-gray-100 text-slate-700 hover:bg-gray-200'
                      }`}
                    >
                      {floor}
                    </button>
                  ))}
                </div>
              </div>

              {/* Direction */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                  <Compass className="h-5 w-5 mr-2 text-blue-600" />
                  DIRECTION
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {directionOptions.map((direction) => (
                    <button
                      key={direction}
                      onClick={() => handleDirectionSelect(direction)}
                      className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 text-center ${
                        selectedDirection === direction
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-gray-100 text-slate-700 hover:bg-gray-200'
                      }`}
                    >
                      {direction}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Button */}
              <div className="text-center">
                <button
                  onClick={handleSearch}
                  className="group relative bg-gradient-to-r from-green-500 to-green-600 text-white px-12 py-4 rounded-xl font-bold text-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                >
                  <span className="relative z-10 flex items-center">
                    <Search className="h-5 w-5 mr-2" />
                    Search
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-500 rounded-xl blur opacity-0 group-hover:opacity-75 transition-opacity"></div>
                </button>
              </div>
            </div>
          </div>

          {/* Additional Features */}
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Home className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Custom Designs</h3>
              <p className="text-slate-600">Tailored architectural solutions for your specific needs</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Ruler className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Precise Planning</h3>
              <p className="text-slate-600">Accurate measurements and detailed floor plans</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <MapPin className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Location Optimized</h3>
              <p className="text-slate-600">Designs optimized for your plot's direction and location</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureDesign;