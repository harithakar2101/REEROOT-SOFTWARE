import { useState, useEffect } from "react";
import { Gauge, Thermometer, Wind, Play, Square, AlertCircle, Settings as SettingsIcon, TrendingUp, Minus, Plus } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export function MachineMonitoring() {
  const [isRunning, setIsRunning] = useState(true);
  const [stirringSpeed, setStirringSpeed] = useState(450);
  const [boilingTemp, setBoilingTemp] = useState(85);
  const [dryerTemp, setDryerTemp] = useState(120);
  const [showSettings, setShowSettings] = useState(false);

  const [temperatureData, setTemperatureData] = useState([
    { time: "00:00", boiling: 82, dryer: 118 },
    { time: "04:00", boiling: 84, dryer: 120 },
    { time: "08:00", boiling: 85, dryer: 122 },
    { time: "12:00", boiling: 85, dryer: 120 },
    { time: "16:00", boiling: 86, dryer: 121 },
    { time: "20:00", boiling: 85, dryer: 120 },
  ]);

  const [speedData, setSpeedData] = useState([
    { time: "00:00", rpm: 430 },
    { time: "04:00", rpm: 445 },
    { time: "08:00", rpm: 450 },
    { time: "12:00", rpm: 448 },
    { time: "16:00", rpm: 452 },
    { time: "20:00", rpm: 450 },
  ]);

  const handleStartMachine = () => {
    if (window.confirm("Are you sure you want to start the machine? Please ensure all parameters are correctly set.")) {
      setIsRunning(true);
    }
  };

  const handleStopMachine = () => {
    if (window.confirm("Are you sure you want to stop the machine? This will halt production.")) {
      setIsRunning(false);
    }
  };

  const adjustSpeed = (delta: number) => {
    setStirringSpeed(prev => Math.max(0, Math.min(1000, prev + delta)));
  };

  const adjustBoilingTemp = (delta: number) => {
    setBoilingTemp(prev => Math.max(0, Math.min(100, prev + delta)));
  };

  const adjustDryerTemp = (delta: number) => {
    setDryerTemp(prev => Math.max(0, Math.min(200, prev + delta)));
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-zinc-900">Machine Monitoring</h1>
          <p className="text-zinc-600 mt-1">Real-time machine parameters and control</p>
        </div>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg hover:from-blue-600 hover:to-cyan-700 transition-colors shadow-lg"
        >
          <SettingsIcon className="w-5 h-5" />
          Advanced Settings
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-500 p-6 rounded-xl shadow-lg text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-white/20 backdrop-blur">
              <Wind className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm text-white/90">Stirring Speed</span>
          </div>
          <div className="text-4xl font-semibold mb-1">{stirringSpeed}</div>
          <div className="text-sm text-white/90 mb-4">RPM</div>
          {isRunning && (
            <div className="flex gap-2">
              <button
                onClick={() => adjustSpeed(-10)}
                className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                onClick={() => adjustSpeed(10)}
                className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-br from-purple-400 via-violet-500 to-indigo-500 p-6 rounded-xl shadow-lg text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-white/20 backdrop-blur">
              <Thermometer className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm text-white/90">Boiling Temperature</span>
          </div>
          <div className="text-4xl font-semibold mb-1">{boilingTemp}</div>
          <div className="text-sm text-white/90 mb-4">°C</div>
          {isRunning && (
            <div className="flex gap-2">
              <button
                onClick={() => adjustBoilingTemp(-1)}
                className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                onClick={() => adjustBoilingTemp(1)}
                className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 p-6 rounded-xl shadow-lg text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-white/20 backdrop-blur">
              <Thermometer className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm text-white/90">Dryer Temperature</span>
          </div>
          <div className="text-4xl font-semibold mb-1">{dryerTemp}</div>
          <div className="text-sm text-white/90 mb-4">°C</div>
          {isRunning && (
            <div className="flex gap-2">
              <button
                onClick={() => adjustDryerTemp(-5)}
                className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                onClick={() => adjustDryerTemp(5)}
                className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-zinc-200 mb-8 shadow-lg">
        <h2 className="text-lg font-semibold text-zinc-900 mb-6">Machine Control</h2>
        <div className="flex items-center gap-4">
          <button
            onClick={handleStartMachine}
            disabled={isRunning}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
              isRunning
                ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                : "bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700 shadow-lg hover:shadow-xl transform hover:scale-105"
            }`}
          >
            <Play className="w-5 h-5" />
            Start Machine
          </button>
          <button
            onClick={handleStopMachine}
            disabled={!isRunning}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
              !isRunning
                ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                : "bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 shadow-lg hover:shadow-xl transform hover:scale-105"
            }`}
          >
            <Square className="w-5 h-5" />
            Stop Machine
          </button>
          <div className="ml-auto flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${isRunning ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
            <span className="text-sm text-zinc-600">
              Status: <span className={`font-medium ${isRunning ? "text-green-600" : "text-red-600"}`}>
                {isRunning ? "Running" : "Stopped"}
              </span>
            </span>
          </div>
        </div>
        {!isRunning && (
          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
            <div>
              <div className="font-medium text-amber-900">Machine Stopped</div>
              <div className="text-sm text-amber-700 mt-1">
                Production is halted. Start the machine to resume operations.
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-zinc-900">Temperature Trends</h2>
            <TrendingUp className="w-5 h-5 text-zinc-400" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={temperatureData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
              <XAxis dataKey="time" stroke="#71717a" style={{ fontSize: '12px' }} />
              <YAxis stroke="#71717a" style={{ fontSize: '12px' }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="boiling" stroke="#ea580c" strokeWidth={2} name="Boiling Temp (°C)" />
              <Line type="monotone" dataKey="dryer" stroke="#dc2626" strokeWidth={2} name="Dryer Temp (°C)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-zinc-900">Stirring Speed Trends</h2>
            <TrendingUp className="w-5 h-5 text-zinc-400" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={speedData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
              <XAxis dataKey="time" stroke="#71717a" style={{ fontSize: '12px' }} />
              <YAxis stroke="#71717a" style={{ fontSize: '12px' }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="rpm" stroke="#2563eb" strokeWidth={2} name="RPM" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {showSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <h3 className="text-2xl font-semibold text-zinc-900 mb-6">Advanced Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Target Stirring Speed (RPM)</label>
                <input
                  type="number"
                  value={stirringSpeed}
                  onChange={(e) => setStirringSpeed(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Target Boiling Temp (°C)</label>
                <input
                  type="number"
                  value={boilingTemp}
                  onChange={(e) => setBoilingTemp(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">Target Dryer Temp (°C)</label>
                <input
                  type="number"
                  value={dryerTemp}
                  onChange={(e) => setDryerTemp(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowSettings(false)}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg hover:from-blue-600 hover:to-cyan-700 transition-all shadow-lg"
              >
                Apply Settings
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="px-4 py-2 border border-zinc-300 rounded-lg hover:bg-zinc-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}