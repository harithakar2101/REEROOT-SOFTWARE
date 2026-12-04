import { Link } from "react-router";
import { Leaf, Factory, ShoppingCart, ArrowRight, Sprout, Recycle, Droplet, TrendingDown, Award, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0f1419] overflow-x-hidden" style={{ fontFamily: 'Archivo, sans-serif' }}>
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#0f1419]/80 border-b border-emerald-900/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-lg flex items-center justify-center rotate-3 shadow-lg shadow-emerald-500/30">
              <Leaf className="w-5 h-5 text-white -rotate-3" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white tracking-tight" style={{ fontFamily: 'DM Serif Display, serif' }}>
                REEROOT
              </h1>
              <p className="text-[10px] text-emerald-400/80 tracking-widest uppercase">Substrate Innovation</p>
            </div>
          </div>
          <Link
            to="/login"
            className="px-5 py-2 bg-emerald-500 text-[#0f1419] rounded-lg font-bold text-sm hover:bg-emerald-400 transition-all hover:scale-105 shadow-lg shadow-emerald-500/30"
          >
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section - Dramatic Split */}
      <div className="relative min-h-screen flex items-center pt-20">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(45deg, #10b981 0px, #10b981 1px, transparent 1px, transparent 50px)`,
            backgroundSize: '100px 100px'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Content */}
            <div className="space-y-8" style={{ animation: 'fadeInUp 0.8s ease-out' }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full backdrop-blur-sm">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-emerald-300 text-sm font-semibold tracking-wide">95% WASTE REDUCTION</span>
              </div>

              <h2 className="text-6xl lg:text-7xl font-normal text-white leading-[1.1]" style={{ fontFamily: 'DM Serif Display, serif' }}>
                From
                <span className="block text-amber-100/60 italic mt-2">Paper Waste</span>
                <span className="block text-emerald-400 mt-2">to Life</span>
              </h2>

              <p className="text-xl text-slate-400 leading-relaxed max-w-lg">
                Revolutionary enzymatic technology transforms discarded paper into premium growing substrate.
                <span className="text-emerald-400 font-semibold"> Sustainable. Profitable. Essential.</span>
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  to="/signup"
                  className="group px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl font-bold text-lg shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 transition-all hover:scale-105 flex items-center gap-3"
                >
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="#story"
                  className="px-8 py-4 border-2 border-emerald-500/30 text-emerald-300 rounded-xl font-bold text-lg hover:bg-emerald-500/10 transition-all backdrop-blur-sm"
                >
                  See the Process
                </a>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-emerald-900/30">
                <div>
                  <div className="text-3xl font-black text-emerald-400" style={{ fontFamily: 'DM Serif Display, serif' }}>10k+</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider">Tons Recycled</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-cyan-400" style={{ fontFamily: 'DM Serif Display, serif' }}>500+</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider">Active Users</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-amber-400" style={{ fontFamily: 'DM Serif Display, serif' }}>98%</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider">Satisfaction</div>
                </div>
              </div>
            </div>

            {/* Right: Image Composition */}
            <div className="relative h-[600px]" style={{ animation: 'fadeInUp 0.8s ease-out 0.2s backwards' }}>
              {/* Main Image - Mushroom Farm */}
              <div className="absolute top-0 right-0 w-[80%] h-[400px] rounded-3xl overflow-hidden shadow-2xl shadow-emerald-500/20 border-4 border-emerald-500/20 rotate-2 hover:rotate-0 transition-transform duration-500">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1762889278403-1d1a57d9a587?w=600"
                  alt="Mushroom growing on substrate"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1419] via-transparent to-transparent"></div>
              </div>

              {/* Secondary Image - Paper Recycling */}
              <div className="absolute bottom-0 left-0 w-[65%] h-[280px] rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/20 border-4 border-cyan-500/20 -rotate-3 hover:rotate-0 transition-transform duration-500">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1770354992725-41c4acac94eb?w=500"
                  alt="Recycled paper material"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1419]/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-white font-bold text-sm flex items-center gap-2">
                    <Recycle className="w-4 h-4 text-cyan-400" />
                    Raw Material: Recycled Paper
                  </div>
                </div>
              </div>

              {/* Floating Stat Card */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-white rounded-2xl p-6 shadow-2xl shadow-emerald-500/40 backdrop-blur-xl border border-emerald-400/30 rotate-6 hover:rotate-0 transition-transform duration-300" style={{ animation: 'float 3s ease-in-out infinite' }}>
                <div className="text-5xl font-black mb-1" style={{ fontFamily: 'DM Serif Display, serif' }}>80%</div>
                <div className="text-sm font-bold opacity-90">Cost Savings</div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-cyan-400 rounded-full flex items-center justify-center">
                  <TrendingDown className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transformation Story */}
      <div id="story" className="relative py-32 bg-gradient-to-b from-[#0f1419] via-emerald-950/20 to-[#0f1419]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h3 className="text-5xl lg:text-6xl font-normal text-white mb-6" style={{ fontFamily: 'DM Serif Display, serif' }}>
              The Transformation Journey
            </h3>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Watch how we turn yesterday's waste into tomorrow's harvest through our innovative enzymatic process
            </p>
          </div>

          {/* Process Steps with Images */}
          <div className="space-y-32">
            {/* Step 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl" style={{ animation: 'fadeInLeft 0.8s ease-out' }}>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1697382609225-03e6fba4821c?w=700"
                  alt="Paper waste collection"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0f1419] via-transparent to-transparent"></div>
                <div className="absolute top-6 left-6 bg-amber-500 text-white rounded-full w-16 h-16 flex items-center justify-center font-black text-2xl shadow-xl" style={{ fontFamily: 'DM Serif Display, serif' }}>
                  1
                </div>
              </div>
              <div style={{ animation: 'fadeInRight 0.8s ease-out' }}>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full mb-6">
                  <Factory className="w-4 h-4 text-amber-400" />
                  <span className="text-amber-300 text-sm font-bold tracking-wide">SOURCE</span>
                </div>
                <h4 className="text-4xl font-normal text-white mb-4" style={{ fontFamily: 'DM Serif Display, serif' }}>
                  Paper Waste Collection
                </h4>
                <p className="text-lg text-slate-400 leading-relaxed mb-6">
                  We partner with printing industries to collect de-inked paper waste that would otherwise end up in landfills.
                  Every month, we prevent <span className="text-amber-400 font-bold">thousands of tons</span> from becoming environmental burden.
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <span>Zero waste to landfill</span>
                  </div>
                  <div className="flex items-center gap-2 text-cyan-400">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    <span>Fair compensation</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="lg:order-2 relative h-[400px] rounded-3xl overflow-hidden shadow-2xl" style={{ animation: 'fadeInRight 0.8s ease-out' }}>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1656740839066-db82019b292b?w=700"
                  alt="Growing process in greenhouse"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-[#0f1419] via-transparent to-transparent"></div>
                <div className="absolute top-6 right-6 bg-emerald-500 text-white rounded-full w-16 h-16 flex items-center justify-center font-black text-2xl shadow-xl" style={{ fontFamily: 'DM Serif Display, serif' }}>
                  2
                </div>
              </div>
              <div className="lg:order-1" style={{ animation: 'fadeInLeft 0.8s ease-out' }}>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full mb-6">
                  <Recycle className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300 text-sm font-bold tracking-wide">TRANSFORM</span>
                </div>
                <h4 className="text-4xl font-normal text-white mb-4" style={{ fontFamily: 'DM Serif Display, serif' }}>
                  Enzymatic Processing
                </h4>
                <p className="text-lg text-slate-400 leading-relaxed mb-6">
                  Our proprietary enzymatic technology breaks down paper fibers into premium substrate with exceptional water retention and nutrient properties.
                  <span className="text-emerald-400 font-bold"> 100% chemical-free</span> and completely organic.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4">
                    <div className="text-2xl font-black text-emerald-400 mb-1" style={{ fontFamily: 'DM Serif Display, serif' }}>92%</div>
                    <div className="text-xs text-slate-500">Water Retention</div>
                  </div>
                  <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-4">
                    <div className="text-2xl font-black text-cyan-400 mb-1" style={{ fontFamily: 'DM Serif Display, serif' }}>100%</div>
                    <div className="text-xs text-slate-500">Organic Process</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl" style={{ animation: 'fadeInLeft 0.8s ease-out' }}>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1735282260412-59db284b82ad?w=700"
                  alt="Thriving mushroom cultivation"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0f1419] via-transparent to-transparent"></div>
                <div className="absolute top-6 left-6 bg-cyan-500 text-white rounded-full w-16 h-16 flex items-center justify-center font-black text-2xl shadow-xl" style={{ fontFamily: 'DM Serif Display, serif' }}>
                  3
                </div>
              </div>
              <div style={{ animation: 'fadeInRight 0.8s ease-out' }}>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-6">
                  <Sprout className="w-4 h-4 text-cyan-400" />
                  <span className="text-cyan-300 text-sm font-bold tracking-wide">HARVEST</span>
                </div>
                <h4 className="text-4xl font-normal text-white mb-4" style={{ fontFamily: 'DM Serif Display, serif' }}>
                  Premium Growing Substrate
                </h4>
                <p className="text-lg text-slate-400 leading-relaxed mb-6">
                  The result? Superior substrate perfect for mushrooms, microgreens, leafy vegetables, and herbs.
                  Our customers report <span className="text-cyan-400 font-bold">40% higher yields</span> compared to traditional alternatives.
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-300 text-sm font-semibold">
                    Mushrooms
                  </div>
                  <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-300 text-sm font-semibold">
                    Microgreens
                  </div>
                  <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-300 text-sm font-semibold">
                    Leafy Vegetables
                  </div>
                  <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-300 text-sm font-semibold">
                    Herbs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Section - Large Image Background */}
      <div className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1656740835412-f0514c91c3e5?w=1600"
            alt="Greenhouse with thriving plants"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1419] via-[#0f1419]/95 to-[#0f1419]/80"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h3 className="text-5xl lg:text-6xl font-normal text-white mb-8 leading-tight" style={{ fontFamily: 'DM Serif Display, serif' }}>
              Real Impact,
              <span className="block text-emerald-400 italic mt-2">Measurable Results</span>
            </h3>

            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="bg-emerald-500/10 backdrop-blur-xl border border-emerald-500/30 rounded-2xl p-8">
                <Droplet className="w-10 h-10 text-cyan-400 mb-4" />
                <div className="text-5xl font-black text-white mb-2" style={{ fontFamily: 'DM Serif Display, serif' }}>9,100L</div>
                <div className="text-emerald-300 font-semibold">Water Saved (YTD)</div>
                <div className="text-sm text-slate-400 mt-2">Equivalent to 36 bathtubs</div>
              </div>

              <div className="bg-cyan-500/10 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-8">
                <Recycle className="w-10 h-10 text-emerald-400 mb-4" />
                <div className="text-5xl font-black text-white mb-2" style={{ fontFamily: 'DM Serif Display, serif' }}>23.4T</div>
                <div className="text-cyan-300 font-semibold">Paper Recycled (YTD)</div>
                <div className="text-sm text-slate-400 mt-2">Preventing landfill overflow</div>
              </div>

              <div className="bg-amber-500/10 backdrop-blur-xl border border-amber-500/30 rounded-2xl p-8">
                <Award className="w-10 h-10 text-amber-400 mb-4" />
                <div className="text-5xl font-black text-white mb-2" style={{ fontFamily: 'DM Serif Display, serif' }}>46.8T</div>
                <div className="text-amber-300 font-semibold">CO₂ Reduced</div>
                <div className="text-sm text-slate-400 mt-2">Same as planting 2,140 trees</div>
              </div>

              <div className="bg-purple-500/10 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-8">
                <Users className="w-10 h-10 text-purple-400 mb-4" />
                <div className="text-5xl font-black text-white mb-2" style={{ fontFamily: 'DM Serif Display, serif' }}>500+</div>
                <div className="text-purple-300 font-semibold">Active Customers</div>
                <div className="text-sm text-slate-400 mt-2">Growing community</div>
              </div>
            </div>

            <Link
              to="/signup"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl font-bold text-lg shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 transition-all hover:scale-105"
            >
              Join the Movement
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Use Cases */}
      <div className="py-32 bg-gradient-to-b from-[#0f1419] to-emerald-950/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h3 className="text-5xl lg:text-6xl font-normal text-white mb-6" style={{ fontFamily: 'DM Serif Display, serif' }}>
              Who We Serve
            </h3>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Sustainable solutions for every stakeholder in the agricultural value chain
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Growers Card */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 p-8 hover:border-emerald-500/40 transition-all">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all"></div>

              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/30">
                  <ShoppingCart className="w-8 h-8 text-white" />
                </div>

                <h4 className="text-3xl font-normal text-white mb-4" style={{ fontFamily: 'DM Serif Display, serif' }}>
                  For Growers & Farmers
                </h4>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    </div>
                    <span>Browse premium substrate products in our marketplace</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    </div>
                    <span>AI-powered crop recommendations based on substrate quality</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    </div>
                    <span>Track orders and manage deliveries in real-time</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    </div>
                    <span>Access sustainability metrics and environmental impact data</span>
                  </li>
                </ul>

                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-400 transition-all hover:scale-105 shadow-lg shadow-emerald-500/30"
                >
                  Start Shopping
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* Printing Industry Card */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 p-8 hover:border-cyan-500/40 transition-all">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl group-hover:bg-cyan-500/10 transition-all"></div>

              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-cyan-500/30">
                  <Factory className="w-8 h-8 text-white" />
                </div>

                <h4 className="text-3xl font-normal text-white mb-4" style={{ fontFamily: 'DM Serif Display, serif' }}>
                  For Printing Industry
                </h4>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    </div>
                    <span>Register to provide paper waste for recycling</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    </div>
                    <span>Receive fair compensation for your waste materials</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    </div>
                    <span>Track waste collection schedules and volumes</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    </div>
                    <span>Meet sustainability and environmental compliance goals</span>
                  </li>
                </ul>

                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 text-white rounded-xl font-bold hover:bg-cyan-400 transition-all hover:scale-105 shadow-lg shadow-cyan-500/30"
                >
                  Register Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1761120812719-33af632a3f67?w=1600"
            alt="Sustainable farm field"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f1419]/90 via-[#0f1419]/80 to-[#0f1419]"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-5xl lg:text-7xl font-normal text-white mb-8 leading-tight" style={{ fontFamily: 'DM Serif Display, serif' }}>
            Ready to Transform
            <span className="block text-emerald-400 italic mt-2">Your Growing Future?</span>
          </h3>

          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join hundreds of satisfied customers and make the switch to sustainable substrate solutions today.
            <span className="text-emerald-400 font-bold"> Your harvest begins here.</span>
          </p>

          <div className="flex flex-wrap gap-6 justify-center">
            <Link
              to="/signup"
              className="px-10 py-5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-2xl font-bold text-xl shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 transition-all hover:scale-105 flex items-center gap-3"
            >
              Create Free Account
              <ArrowRight className="w-6 h-6" />
            </Link>
            <Link
              to="/login"
              className="px-10 py-5 border-2 border-emerald-500/50 text-emerald-300 rounded-2xl font-bold text-xl hover:bg-emerald-500/10 transition-all backdrop-blur-sm"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-emerald-900/20 bg-[#0a0e12] backdrop-blur-sm py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-lg flex items-center justify-center rotate-3">
                <Leaf className="w-5 h-5 text-white -rotate-3" />
              </div>
              <div>
                <div className="font-black text-white text-lg" style={{ fontFamily: 'DM Serif Display, serif' }}>REEROOT</div>
                <div className="text-xs text-emerald-400/60 tracking-widest uppercase">Paper De-Inking Substrate</div>
              </div>
            </div>
            <div className="text-sm text-slate-500">
              © 2026 REEROOT. All rights reserved. Transforming waste into life.
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(6deg);
          }
          50% {
            transform: translateY(-10px) rotate(6deg);
          }
        }
      `}</style>
    </div>
  );
}
