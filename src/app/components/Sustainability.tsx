import { useState } from "react";
import { Recycle, Droplet, TreeDeciduous, TrendingUp, Download, Calendar, Filter } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from "recharts";

export function Sustainability() {
  const [selectedView, setSelectedView] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');
  const [showDetails, setShowDetails] = useState(false);

  const monthlyData = [
    { month: "Jan", recycled: 3200, waterSaved: 1200, landfill: 2800 },
    { month: "Feb", recycled: 3500, waterSaved: 1350, landfill: 3100 },
    { month: "Mar", recycled: 3800, waterSaved: 1450, landfill: 3400 },
    { month: "Apr", recycled: 4100, waterSaved: 1600, landfill: 3700 },
    { month: "May", recycled: 4300, waterSaved: 1700, landfill: 3900 },
    { month: "Jun", recycled: 4500, waterSaved: 1800, landfill: 4100 },
  ];

  const quarterlyData = [
    { period: "Q1 2026", recycled: 10500, waterSaved: 4000, landfill: 9300 },
    { period: "Q2 2026", recycled: 12900, waterSaved: 5100, landfill: 11700 },
  ];

  const yearlyData = [
    { year: "2024", recycled: 38000, waterSaved: 15000, landfill: 34000 },
    { year: "2025", recycled: 45000, waterSaved: 18000, landfill: 40500 },
    { year: "2026", recycled: 23400, waterSaved: 9100, landfill: 21000 },
  ];

  const cumulativeData = [
    { month: "Jan", total: 3200 },
    { month: "Feb", total: 6700 },
    { month: "Mar", total: 10500 },
    { month: "Apr", total: 14600 },
    { month: "May", total: 18900 },
    { month: "Jun", total: 23400 },
  ];

  const getChartData = () => {
    switch (selectedView) {
      case 'quarterly':
        return quarterlyData;
      case 'yearly':
        return yearlyData;
      default:
        return monthlyData;
    }
  };

  const getXAxisKey = () => {
    switch (selectedView) {
      case 'quarterly':
        return 'period';
      case 'yearly':
        return 'year';
      default:
        return 'month';
    }
  };

  const handleExportReport = () => {
    const report = {
      generatedDate: new Date().toISOString(),
      view: selectedView,
      data: getChartData(),
      summary: {
        totalRecycled: "23.4 tons",
        waterSaved: "9,100 liters",
        landfillAvoided: "21.0 tons",
        co2Reduced: "46.8 tons",
        energySaved: "234 MWh"
      }
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sustainability-report-${selectedView}-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-zinc-900">Sustainability Dashboard</h1>
          <p className="text-zinc-600 mt-1">Environmental impact metrics and analytics</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex items-center gap-2 px-4 py-2 border border-zinc-300 rounded-lg hover:bg-zinc-50 transition-colors"
          >
            <Filter className="w-4 h-4" />
            {showDetails ? 'Hide Details' : 'Show Details'}
          </button>
          <button
            onClick={handleExportReport}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg"
          >
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setSelectedView('monthly')}
          className={`px-4 py-2 rounded-lg transition-all ${
            selectedView === 'monthly'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
              : 'bg-white border border-purple-200 text-slate-700 hover:bg-purple-50'
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setSelectedView('quarterly')}
          className={`px-4 py-2 rounded-lg transition-all ${
            selectedView === 'quarterly'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
              : 'bg-white border border-purple-200 text-slate-700 hover:bg-purple-50'
          }`}
        >
          Quarterly
        </button>
        <button
          onClick={() => setSelectedView('yearly')}
          className={`px-4 py-2 rounded-lg transition-all ${
            selectedView === 'yearly'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
              : 'bg-white border border-purple-200 text-slate-700 hover:bg-purple-50'
          }`}
        >
          Yearly
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-white/20 backdrop-blur">
              <Recycle className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm text-white/90">Paper Waste Recycled</span>
          </div>
          <div className="text-4xl font-semibold text-white">23.4</div>
          <div className="text-sm text-white/90 mt-1">tons (YTD)</div>
          <div className="flex items-center gap-1 mt-3 text-sm text-white/90">
            <TrendingUp className="w-4 h-4" />
            <span>+12% from last period</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-white/20 backdrop-blur">
              <Droplet className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm text-white/90">Water Saved</span>
          </div>
          <div className="text-4xl font-semibold text-white">9,100</div>
          <div className="text-sm text-white/90 mt-1">liters (YTD)</div>
          <div className="flex items-center gap-1 mt-3 text-sm text-white/90">
            <TrendingUp className="w-4 h-4" />
            <span>+8% from last period</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-violet-400 via-purple-500 to-fuchsia-500 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-white/20 backdrop-blur">
              <TreeDeciduous className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm text-white/90">Landfill Waste Avoided</span>
          </div>
          <div className="text-4xl font-semibold text-white">21.0</div>
          <div className="text-sm text-white/90 mt-1">tons (YTD)</div>
          <div className="flex items-center gap-1 mt-3 text-sm text-white/90">
            <TrendingUp className="w-4 h-4" />
            <span>+15% from last period</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow">
          <h2 className="text-lg font-semibold text-zinc-900 mb-4">Environmental Impact ({selectedView})</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={getChartData()}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
              <XAxis dataKey={getXAxisKey()} stroke="#71717a" style={{ fontSize: '12px' }} />
              <YAxis stroke="#71717a" style={{ fontSize: '12px' }} />
              <Tooltip />
              <Legend />
              <Bar key="bar-recycled" dataKey="recycled" fill="#22c55e" name="Paper Recycled (kg)" />
              <Bar key="bar-landfill" dataKey="landfill" fill="#f59e0b" name="Landfill Avoided (kg)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow">
          <h2 className="text-lg font-semibold text-zinc-900 mb-4">Cumulative Paper Recycled</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={cumulativeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
              <XAxis dataKey="month" stroke="#71717a" style={{ fontSize: '12px' }} />
              <YAxis stroke="#71717a" style={{ fontSize: '12px' }} />
              <Tooltip />
              <Legend />
              <Line key="line-total" type="monotone" dataKey="total" stroke="#22c55e" strokeWidth={3} name="Total (kg)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow mb-8">
        <h2 className="text-lg font-semibold text-zinc-900 mb-4">Environmental Benefits</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
            <div className="text-sm text-green-700 mb-2">CO₂ Emissions Reduced</div>
            <div className="text-2xl font-semibold text-green-900">46.8 tons</div>
            <div className="text-xs text-green-600 mt-1">Equivalent to planting 2,140 trees</div>
          </div>
          <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
            <div className="text-sm text-blue-700 mb-2">Energy Saved</div>
            <div className="text-2xl font-semibold text-blue-900">234 MWh</div>
            <div className="text-xs text-blue-600 mt-1">Enough to power 78 homes for a month</div>
          </div>
        </div>
      </div>

      {showDetails && (
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow">
          <h2 className="text-lg font-semibold text-zinc-900 mb-4">Detailed Metrics</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 border border-zinc-200 rounded-lg">
              <div className="text-sm text-zinc-600 mb-2">Average Daily Recycling</div>
              <div className="text-xl font-semibold text-zinc-900">130 kg</div>
            </div>
            <div className="p-4 border border-zinc-200 rounded-lg">
              <div className="text-sm text-zinc-600 mb-2">Water Efficiency</div>
              <div className="text-xl font-semibold text-zinc-900">92%</div>
            </div>
            <div className="p-4 border border-zinc-200 rounded-lg">
              <div className="text-sm text-zinc-600 mb-2">Waste Diversion Rate</div>
              <div className="text-xl font-semibold text-zinc-900">89%</div>
            </div>
            <div className="p-4 border border-zinc-200 rounded-lg">
              <div className="text-sm text-zinc-600 mb-2">Carbon Footprint Reduction</div>
              <div className="text-xl font-semibold text-zinc-900">34%</div>
            </div>
            <div className="p-4 border border-zinc-200 rounded-lg">
              <div className="text-sm text-zinc-600 mb-2">Renewable Energy Usage</div>
              <div className="text-xl font-semibold text-zinc-900">67%</div>
            </div>
            <div className="p-4 border border-zinc-200 rounded-lg">
              <div className="text-sm text-zinc-600 mb-2">Substrate Quality Score</div>
              <div className="text-xl font-semibold text-zinc-900">4.6/5.0</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
