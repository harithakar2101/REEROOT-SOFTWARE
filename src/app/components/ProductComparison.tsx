import { Check, X, TrendingUp, Leaf, DollarSign, Recycle, Package, Award } from "lucide-react";

export function ProductComparison() {
  const features = [
    { name: "Eco-Friendly Production", icon: Recycle },
    { name: "Paper Waste Recycling", icon: Leaf },
    { name: "Enzymatic De-Inking Process", icon: Award },
    { name: "Organic Certification", icon: Check },
    { name: "High Water Retention (85-90%)", icon: TrendingUp },
    { name: "pH Balanced (6.0-7.5)", icon: Package },
    { name: "Cost Per Kg", icon: DollarSign, isPrice: true },
    { name: "Bulk Discounts Available", icon: Package },
    { name: "Custom Blending Options", icon: Package },
    { name: "Same-Day Processing", icon: TrendingUp },
    { name: "Carbon Neutral Shipping", icon: Recycle },
    { name: "Quality Guarantee", icon: Award },
  ];

  const comparison = [
    {
      company: "REEROOT",
      logo: "RR",
      tagline: "Premium Substrate from Recycled Paper",
      gradient: "from-blue-600 to-cyan-600",
      features: {
        "Eco-Friendly Production": true,
        "Paper Waste Recycling": true,
        "Enzymatic De-Inking Process": true,
        "Organic Certification": true,
        "High Water Retention (85-90%)": true,
        "pH Balanced (6.0-7.5)": true,
        "Cost Per Kg": "₹95-120",
        "Bulk Discounts Available": true,
        "Custom Blending Options": true,
        "Same-Day Processing": true,
        "Carbon Neutral Shipping": true,
        "Quality Guarantee": true,
      },
      highlight: true
    },
    {
      company: "CocoGrow",
      logo: "CG",
      tagline: "Coconut Coir-Based Substrate",
      gradient: "from-amber-600 to-orange-600",
      features: {
        "Eco-Friendly Production": true,
        "Paper Waste Recycling": false,
        "Enzymatic De-Inking Process": false,
        "Organic Certification": true,
        "High Water Retention (85-90%)": false,
        "pH Balanced (6.0-7.5)": true,
        "Cost Per Kg": "₹145-180",
        "Bulk Discounts Available": true,
        "Custom Blending Options": false,
        "Same-Day Processing": false,
        "Carbon Neutral Shipping": false,
        "Quality Guarantee": true,
      }
    },
    {
      company: "PeatPro",
      logo: "PP",
      tagline: "Traditional Peat Moss Substrate",
      gradient: "from-green-600 to-emerald-600",
      features: {
        "Eco-Friendly Production": false,
        "Paper Waste Recycling": false,
        "Enzymatic De-Inking Process": false,
        "Organic Certification": false,
        "High Water Retention (85-90%)": true,
        "pH Balanced (6.0-7.5)": false,
        "Cost Per Kg": "₹160-200",
        "Bulk Discounts Available": false,
        "Custom Blending Options": false,
        "Same-Day Processing": false,
        "Carbon Neutral Shipping": false,
        "Quality Guarantee": true,
      }
    },
    {
      company: "AgriMix",
      logo: "AM",
      tagline: "Multi-Component Growing Medium",
      gradient: "from-purple-600 to-pink-600",
      features: {
        "Eco-Friendly Production": true,
        "Paper Waste Recycling": false,
        "Enzymatic De-Inking Process": false,
        "Organic Certification": true,
        "High Water Retention (85-90%)": false,
        "pH Balanced (6.0-7.5)": true,
        "Cost Per Kg": "₹130-165",
        "Bulk Discounts Available": true,
        "Custom Blending Options": true,
        "Same-Day Processing": false,
        "Carbon Neutral Shipping": false,
        "Quality Guarantee": false,
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            <TrendingUp className="w-4 h-4" />
            Product Comparison
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            See How <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">REEROOT</span> Compares
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We're committed to providing the best value and sustainability in the market. Here's how we stack up against the competition.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="backdrop-blur-xl bg-white/80 rounded-3xl shadow-2xl border border-white/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left p-6 bg-gradient-to-r from-slate-50 to-blue-50">
                    <div className="text-sm font-semibold text-slate-600 mb-1">Features</div>
                  </th>
                  {comparison.map((company, idx) => (
                    <th key={idx} className={`p-6 text-center ${company.highlight ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-x-2 border-t-2 border-blue-500' : 'bg-slate-50'}`}>
                      <div className={`w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${company.gradient} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                        {company.logo}
                      </div>
                      <div className="font-bold text-slate-900 mb-1">{company.company}</div>
                      <div className="text-xs text-slate-600">{company.tagline}</div>
                      {company.highlight && (
                        <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold rounded-full">
                          <Award className="w-3 h-3" />
                          Best Value
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {features.map((feature, featureIdx) => {
                  const Icon = feature.icon;
                  return (
                    <tr key={featureIdx} className={`border-b border-slate-100 ${featureIdx % 2 === 0 ? 'bg-white/50' : 'bg-slate-50/50'}`}>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <Icon className="w-5 h-5 text-slate-500" />
                          <span className="font-medium text-slate-900">{feature.name}</span>
                        </div>
                      </td>
                      {comparison.map((company, companyIdx) => {
                        const value = company.features[feature.name];
                        return (
                          <td key={companyIdx} className={`p-4 text-center ${company.highlight ? 'bg-blue-50/30 border-x-2 border-blue-500' : ''}`}>
                            {feature.isPrice ? (
                              <div className="font-bold text-slate-900">{value}</div>
                            ) : value === true ? (
                              <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-100">
                                <Check className="w-5 h-5 text-green-600" />
                              </div>
                            ) : (
                              <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-100">
                                <X className="w-5 h-5 text-red-600" />
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <td className="p-6"></td>
                  {comparison.map((company, idx) => (
                    <td key={idx} className={`p-6 text-center ${company.highlight ? 'bg-gradient-to-br from-blue-50 to-cyan-50 border-x-2 border-b-2 border-blue-500' : 'bg-slate-50'}`}>
                      <a
                        href={company.highlight ? "/app/marketplace" : "#"}
                        className={`inline-flex items-center justify-center px-6 py-3 rounded-xl font-bold transition-all ${
                          company.highlight
                            ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:scale-105'
                            : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {company.highlight ? 'Choose REEROOT' : 'Other Brand'}
                      </a>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Key Advantages */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-green-500/30">
              <Recycle className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">95% Waste Recycled</h3>
            <p className="text-slate-600 text-sm">
              Our unique enzymatic process recycles 95% of paper waste, making us the most sustainable choice in the market.
            </p>
          </div>

          <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-blue-500/30">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Up to 40% Cost Savings</h3>
            <p className="text-slate-600 text-sm">
              Save significantly compared to traditional substrates while getting superior quality and environmental benefits.
            </p>
          </div>

          <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-purple-500/30">
              <Award className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Quality Guaranteed</h3>
            <p className="text-slate-600 text-sm">
              100% satisfaction guarantee with consistent quality, optimal pH balance, and excellent water retention properties.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 backdrop-blur-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 rounded-3xl shadow-2xl p-8 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Ready to Make the Switch?</h3>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Join hundreds of satisfied customers who've already switched to REEROOT's sustainable, cost-effective substrate solutions.
          </p>
          <a
            href="/app/marketplace"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-bold shadow-xl hover:bg-blue-50 transition-all hover:scale-105"
          >
            <ShoppingCart className="w-5 h-5" />
            Shop Now
          </a>
        </div>
      </div>
    </div>
  );
}

function ShoppingCart({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}
