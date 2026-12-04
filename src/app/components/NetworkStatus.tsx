import { Wifi, WifiOff, Cloud, CloudOff } from 'lucide-react';
import { usePWA } from '../hooks/usePWA';

export function NetworkStatus() {
  const { isOnline, isInstalled } = usePWA();

  return (
    <div className="flex items-center gap-3">
      {/* Connection Status */}
      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
        isOnline 
          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
          : 'bg-amber-50 text-amber-700 border border-amber-200'
      }`}>
        {isOnline ? (
          <>
            <Wifi className="w-3.5 h-3.5" />
            <span>Online</span>
          </>
        ) : (
          <>
            <WifiOff className="w-3.5 h-3.5" />
            <span>Offline</span>
          </>
        )}
      </div>

      {/* PWA Status */}
      {isInstalled && (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
          <Cloud className="w-3.5 h-3.5" />
          <span>PWA Mode</span>
        </div>
      )}
    </div>
  );
}
