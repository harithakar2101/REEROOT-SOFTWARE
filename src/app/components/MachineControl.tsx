import { useState } from "react";
import { Sliders, Gauge, Thermometer, Wind, Power, Save, RefreshCw, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export function MachineControl() {
  const [stirringSpeed, setStirringSpeed] = useState(250);
  const [boilingTemp, setBoilingTemp] = useState(85);
  const [dryerTemp, setDryerTemp] = useState(120);
  const [machineRunning, setMachineRunning] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleStartMachine = () => {
    if (window.confirm("Are you sure you want to start the machine with current settings?")) {
      setMachineRunning(true);
      toast.success("Machine started successfully", {
        description: `Speed: ${stirringSpeed} RPM | Boiling: ${boilingTemp}°C | Dryer: ${dryerTemp}°C`
      });
    }
  };

  const handleStopMachine = () => {
    if (window.confirm("Are you sure you want to stop the machine?")) {
      setMachineRunning(false);
      toast.info("Machine stopped");
    }
  };

  const handleSaveSettings = () => {
    setSaving(true);
    setTimeout(() => {
      toast.success("Settings saved successfully");
      setSaving(false);
    }, 1000);
  };

  const handleResetSettings = () => {
    if (window.confirm("Reset to default settings?")) {
      setStirringSpeed(250);
      setBoilingTemp(85);
      setDryerTemp(120);
      toast.info("Settings reset to defaults");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Sliders className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Machine Control
              </h1>
              <p className="text-slate-600 text-sm">Control stirring speed, temperatures, and machine operations</p>
            </div>
          </div>
        </div>

        {/* Machine Status Alert */}
        <div className={`mb-6 p-4 rounded-2xl border-2 ${
          machineRunning
            ? 'bg-green-50 border-green-500'
            : 'bg-slate-50 border-slate-300'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${machineRunning ? 'bg-green-500 animate-pulse' : 'bg-slate-400'}`}></div>
            <p className={`font-semibold ${machineRunning ? 'text-green-700' : 'text-slate-600'}`}>
              Machine Status: {machineRunning ? 'RUNNING' : 'STOPPED'}
            </p>
          </div>
        </div>

        {/* Control Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Stirring Speed Control */}
          <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                <Gauge className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Stirring Speed</h3>
                <p className="text-xs text-slate-600">RPM (Rotations per minute)</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm text-slate-600">Current Speed</span>
                <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {stirringSpeed}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="500"
                step="10"
                value={stirringSpeed}
                onChange={(e) => setStirringSpeed(Number(e.target.value))}
                disabled={machineRunning}
                className="w-full h-3 bg-gradient-to-r from-purple-200 to-pink-200 rounded-lg appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: `linear-gradient(to right, rgb(168 85 247) 0%, rgb(236 72 153) ${(stirringSpeed / 500) * 100}%, rgb(226 232 240) ${(stirringSpeed / 500) * 100}%, rgb(226 232 240) 100%)`
                }}
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0</span>
                <span>250</span>
                <span>500 RPM</span>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Min Speed:</span>
                <span className="font-semibold">0 RPM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Max Speed:</span>
                <span className="font-semibold">500 RPM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Recommended:</span>
                <span className="font-semibold">200-300 RPM</span>
              </div>
            </div>
          </div>

          {/* Boiling Temperature Control */}
          <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Thermometer className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Boiling Temperature</h3>
                <p className="text-xs text-slate-600">Celsius (°C)</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm text-slate-600">Current Temp</span>
                <span className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  {boilingTemp}°C
                </span>
              </div>
              <input
                type="range"
                min="60"
                max="100"
                step="5"
                value={boilingTemp}
                onChange={(e) => setBoilingTemp(Number(e.target.value))}
                disabled={machineRunning}
                className="w-full h-3 bg-gradient-to-r from-orange-200 to-red-200 rounded-lg appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: `linear-gradient(to right, rgb(249 115 22) 0%, rgb(239 68 68) ${((boilingTemp - 60) / 40) * 100}%, rgb(226 232 240) ${((boilingTemp - 60) / 40) * 100}%, rgb(226 232 240) 100%)`
                }}
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>60°C</span>
                <span>80°C</span>
                <span>100°C</span>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Min Temp:</span>
                <span className="font-semibold">60°C</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Max Temp:</span>
                <span className="font-semibold">100°C</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Recommended:</span>
                <span className="font-semibold">80-90°C</span>
              </div>
            </div>
          </div>

          {/* Dryer Temperature Control */}
          <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                <Wind className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Dryer Temperature</h3>
                <p className="text-xs text-slate-600">Celsius (°C)</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm text-slate-600">Current Temp</span>
                <span className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
                  {dryerTemp}°C
                </span>
              </div>
              <input
                type="range"
                min="80"
                max="160"
                step="5"
                value={dryerTemp}
                onChange={(e) => setDryerTemp(Number(e.target.value))}
                disabled={machineRunning}
                className="w-full h-3 bg-gradient-to-r from-amber-200 to-yellow-200 rounded-lg appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: `linear-gradient(to right, rgb(245 158 11) 0%, rgb(234 179 8) ${((dryerTemp - 80) / 80) * 100}%, rgb(226 232 240) ${((dryerTemp - 80) / 80) * 100}%, rgb(226 232 240) 100%)`
                }}
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>80°C</span>
                <span>120°C</span>
                <span>160°C</span>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Min Temp:</span>
                <span className="font-semibold">80°C</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Max Temp:</span>
                <span className="font-semibold">160°C</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Recommended:</span>
                <span className="font-semibold">110-130°C</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 p-6">
          <div className="flex items-start gap-4 mb-6">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Important Safety Information</h3>
              <p className="text-sm text-slate-600">
                Ensure all parameters are within recommended ranges before starting the machine. Settings cannot be changed while the machine is running.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button
              onClick={handleStartMachine}
              disabled={machineRunning}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-medium shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <Power className="w-5 h-5" />
              Start Machine
            </button>

            <button
              onClick={handleStopMachine}
              disabled={!machineRunning}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl font-medium shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <Power className="w-5 h-5" />
              Stop Machine
            </button>

            <button
              onClick={handleSaveSettings}
              disabled={saving}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Save Settings
                </>
              )}
            </button>

            <button
              onClick={handleResetSettings}
              disabled={machineRunning}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-300 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <RefreshCw className="w-5 h-5" />
              Reset
            </button>
          </div>
        </div>

        {/* Current Settings Summary */}
        <div className="mt-6 backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Current Configuration Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200">
              <p className="text-sm text-slate-600 mb-1">Stirring Speed</p>
              <p className="text-2xl font-bold text-purple-700">{stirringSpeed} RPM</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl border border-orange-200">
              <p className="text-sm text-slate-600 mb-1">Boiling Temperature</p>
              <p className="text-2xl font-bold text-orange-700">{boilingTemp}°C</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl border border-amber-200">
              <p className="text-sm text-slate-600 mb-1">Dryer Temperature</p>
              <p className="text-2xl font-bold text-amber-700">{dryerTemp}°C</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
