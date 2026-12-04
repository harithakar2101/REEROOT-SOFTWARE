import { useState, useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';
import { usePWA } from './hooks/usePWA';
import { Wifi, WifiOff } from 'lucide-react';

export default function App() {
  const { isOnline } = usePWA();
  const [showOfflineNotification, setShowOfflineNotification] = useState(false);
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    if (!isOnline) {
      setWasOffline(true);
      setShowOfflineNotification(true);
    } else if (wasOffline && isOnline) {
      // Show "back online" notification briefly
      setShowOfflineNotification(false);
      const timer = setTimeout(() => setWasOffline(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isOnline, wasOffline]);

  return (
    <>
      <RouterProvider router={router} />
      
      {/* PWA Install Prompt */}
      <PWAInstallPrompt />
      
      {/* Offline Notification */}
      {!isOnline && showOfflineNotification && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-top-4 duration-500">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3">
            <WifiOff className="w-5 h-5" />
            <div>
              <p className="font-semibold text-sm">You're offline</p>
              <p className="text-xs opacity-90">Some features may be limited</p>
            </div>
          </div>
        </div>
      )}
      
      {/* Back Online Notification */}
      {isOnline && wasOffline && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-top-4 duration-500">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3">
            <Wifi className="w-5 h-5" />
            <div>
              <p className="font-semibold text-sm">Back online</p>
              <p className="text-xs opacity-90">All features are available</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}