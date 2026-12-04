import { useState } from "react";
import { Sprout, Droplet, Clock, TrendingUp, ChevronDown, ChevronUp, Bookmark, BookmarkCheck, Leaf } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Crop {
  name: string;
  suitability: number;
  waterRetention: string;
  decompositionPeriod: string;
  waterRequirement: string;
  tips: string[];
  image: string;
  description: string;
}

export function CropRecommendation() {
  const [expandedCrop, setExpandedCrop] = useState<string | null>(null);
  const [savedCrops, setSavedCrops] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState<'suitability' | 'name'>('suitability');

  const crops: Crop[] = [
    {
      name: "Mushrooms",
      suitability: 95,
      waterRetention: "High (85-90%)",
      decompositionPeriod: "3-4 weeks",
      waterRequirement: "Moderate - mist 2-3 times daily",
      image: "https://images.unsplash.com/photo-1735282260412-59db284b82ad?w=400",
      description: "Excellent substrate compatibility for various mushroom species",
      tips: [
        "Maintain humidity at 80-85%",
        "Keep temperature between 20-25°C",
        "Ensure proper air circulation",
        "Monitor for contamination daily",
      ],
    },
    {
      name: "Microgreens",
      suitability: 90,
      waterRetention: "High (80-85%)",
      decompositionPeriod: "2-3 weeks",
      waterRequirement: "Light - mist 1-2 times daily",
      image: "https://images.unsplash.com/photo-1641893720944-15c83082f2f5?w=400",
      description: "Perfect for fast-growing nutrient-dense microgreens",
      tips: [
        "Harvest within 7-14 days",
        "Maintain even moisture",
        "Provide indirect light",
        "Ensure proper ventilation",
      ],
    },
    {
      name: "Leafy Vegetables",
      suitability: 88,
      waterRetention: "Medium (70-75%)",
      decompositionPeriod: "4-6 weeks",
      waterRequirement: "Regular - water once daily",
      image: "https://images.unsplash.com/photo-1641919105784-f0838a756e58?w=400",
      description: "Ideal for lettuce, spinach, and other leafy greens",
      tips: [
        "Maintain pH between 6.0-6.5",
        "Provide 6-8 hours sunlight",
        "Apply organic fertilizer weekly",
        "Harvest outer leaves first",
      ],
    },
    {
      name: "Herbs",
      suitability: 82,
      waterRetention: "Medium (65-70%)",
      decompositionPeriod: "5-7 weeks",
      waterRequirement: "Moderate - water when top inch is dry",
      image: "https://images.unsplash.com/photo-1601618595243-e8cf5deb75bf?w=400",
      description: "Great for basil, parsley, cilantro and culinary herbs",
      tips: [
        "Ensure good drainage",
        "Prune regularly for bushier growth",
        "Rotate crops seasonally",
        "Harvest in morning for best flavor",
      ],
    },
  ];

  const sortedCrops = [...crops].sort((a, b) => {
    if (sortBy === 'suitability') {
      return b.suitability - a.suitability;
    }
    return a.name.localeCompare(b.name);
  });

  const toggleExpanded = (cropName: string) => {
    setExpandedCrop(expandedCrop === cropName ? null : cropName);
  };

  const toggleSaved = (cropName: string) => {
    const newSaved = new Set(savedCrops);
    if (newSaved.has(cropName)) {
      newSaved.delete(cropName);
    } else {
      newSaved.add(cropName);
    }
    setSavedCrops(newSaved);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/30">
              <Sprout className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Crop Recommendations
              </h1>
              <p className="text-slate-600 mt-1">Optimal crop suggestions for enzymatic substrate</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-600">Sort by:</span>
            <button
              onClick={() => setSortBy('suitability')}
              className={`px-4 py-2.5 rounded-xl font-medium transition-all ${
                sortBy === 'suitability'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/30'
                  : 'backdrop-blur-xl bg-white/80 border border-white/50 text-slate-700 hover:bg-green-50'
              }`}
            >
              Suitability
            </button>
            <button
              onClick={() => setSortBy('name')}
              className={`px-4 py-2.5 rounded-xl font-medium transition-all ${
                sortBy === 'name'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/30'
                  : 'backdrop-blur-xl bg-white/80 border border-white/50 text-slate-700 hover:bg-green-50'
              }`}
            >
              Name
            </button>
          </div>
        </div>

        {/* Crop Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {sortedCrops.map((crop) => (
            <div
              key={crop.name}
              className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer"
              onClick={() => toggleExpanded(crop.name)}
            >
              {/* Crop Image */}
              <div className="relative h-40 overflow-hidden bg-gradient-to-br from-green-100 to-emerald-100">
                <ImageWithFallback
                  src={crop.image}
                  alt={crop.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full">
                  <Leaf className={`w-4 h-4 ${
                    crop.suitability >= 90 ? 'text-green-600' :
                    crop.suitability >= 85 ? 'text-cyan-600' : 'text-purple-600'
                  }`} />
                </div>
              </div>

              {/* Crop Info */}
              <div className="p-5 text-center">
                <h3 className="font-bold text-slate-900 mb-2 text-lg">{crop.name}</h3>
                <div className="mb-3">
                  <div className="text-3xl font-bold mb-1">
                    <span className={`bg-gradient-to-r ${
                      crop.suitability >= 90 ? 'from-green-600 to-emerald-600' :
                      crop.suitability >= 85 ? 'from-cyan-600 to-blue-600' : 'from-purple-600 to-violet-600'
                    } bg-clip-text text-transparent`}>
                      {crop.suitability}%
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 font-medium">Suitability Score</div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-200 rounded-full h-2 mb-3">
                  <div
                    className={`h-2 rounded-full ${
                      crop.suitability >= 90 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                      crop.suitability >= 85 ? 'bg-gradient-to-r from-cyan-500 to-blue-500' : 'bg-gradient-to-r from-purple-500 to-violet-500'
                    }`}
                    style={{ width: `${crop.suitability}%` }}
                  />
                </div>

                <p className="text-sm text-slate-600">{crop.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Crop Information */}
        <div className="grid gap-6">
          {sortedCrops.map((crop) => (
            <div key={crop.name} className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 overflow-hidden hover:shadow-2xl transition-all duration-300">
              <div className="p-6 border-b border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {/* Crop Thumbnail */}
                    <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-white shadow-lg">
                      <ImageWithFallback
                        src={crop.image}
                        alt={crop.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{crop.name}</h3>
                      <p className="text-sm text-slate-600 mt-1">{crop.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-slate-200 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full ${
                            crop.suitability >= 90 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                            crop.suitability >= 85 ? 'bg-gradient-to-r from-cyan-500 to-blue-500' : 'bg-gradient-to-r from-purple-500 to-violet-500'
                          }`}
                          style={{ width: `${crop.suitability}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-slate-900 w-12">{crop.suitability}%</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaved(crop.name);
                      }}
                      className={`p-2.5 rounded-xl transition-all shadow-lg ${
                        savedCrops.has(crop.name)
                          ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-blue-500/30'
                          : 'bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-slate-600'
                      }`}
                    >
                      {savedCrops.has(crop.name) ? (
                        <BookmarkCheck className="w-5 h-5" />
                      ) : (
                        <Bookmark className="w-5 h-5" />
                      )}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpanded(crop.name);
                      }}
                      className="p-2.5 hover:bg-slate-100 rounded-xl transition-colors"
                    >
                      {expandedCrop === crop.name ? (
                        <ChevronUp className="w-5 h-5 text-slate-600" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-600" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {expandedCrop === crop.name && (
                <div className="p-6 bg-gradient-to-br from-slate-50 to-blue-50">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="backdrop-blur-xl bg-white/80 p-5 rounded-xl shadow-lg border border-white/50">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                          <Droplet className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-600">Water Retention</div>
                          <div className="font-bold text-slate-900 mt-1">{crop.waterRetention}</div>
                        </div>
                      </div>
                    </div>

                    <div className="backdrop-blur-xl bg-white/80 p-5 rounded-xl shadow-lg border border-white/50">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                          <Clock className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-600">Decomposition Period</div>
                          <div className="font-bold text-slate-900 mt-1">{crop.decompositionPeriod}</div>
                        </div>
                      </div>
                    </div>

                    <div className="backdrop-blur-xl bg-white/80 p-5 rounded-xl shadow-lg border border-white/50">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/30">
                          <TrendingUp className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-600">Water Requirement</div>
                          <div className="font-bold text-slate-900 mt-1">{crop.waterRequirement}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                      <Sprout className="w-5 h-5 text-green-600" />
                      Growth Tips
                    </div>
                    <ul className="space-y-2">
                      {crop.tips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 p-4 backdrop-blur-xl bg-white/80 rounded-xl shadow border border-white/50">
                          <span className="text-green-600 mt-0.5 font-bold text-lg">✓</span>
                          <span className="flex-1">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Saved Crops Section */}
        {savedCrops.size > 0 && (
          <div className="mt-8 backdrop-blur-xl bg-white/80 border border-white/50 p-6 rounded-2xl shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <BookmarkCheck className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Saved Crops ({savedCrops.size})</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {Array.from(savedCrops).map((cropName) => {
                const crop = crops.find(c => c.name === cropName);
                return (
                  <span
                    key={cropName}
                    className="px-4 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-300 rounded-xl text-sm font-semibold text-blue-900 flex items-center gap-2"
                  >
                    <Leaf className="w-4 h-4 text-green-600" />
                    {cropName}
                    {crop && <span className="text-xs text-blue-600">({crop.suitability}%)</span>}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}