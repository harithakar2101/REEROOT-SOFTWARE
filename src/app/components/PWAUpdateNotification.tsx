import { RefreshCw, X } from 'lucide-react';

interface PWAUpdateNotificationProps {
  onUpdate: () => void;
  onDismiss: () => void;
}

export function PWAUpdateNotification({ onUpdate, onDismiss }: PWAUpdateNotificationProps) {
  return (
    <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-top-4 duration-500">
      <div className="bg-white rounded-xl shadow-2xl border border-blue-100 p-4 max-w-sm backdrop-blur-xl bg-white/95">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <RefreshCw className="w-5 h-5 text-white" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-slate-900 mb-1">
              Update Available
            </h4>
            <p className="text-xs text-slate-600 mb-3">
              A new version of REEROOT is ready. Update now for the latest features.
            </p>
            
            <div className="flex gap-2">
              <button
                onClick={onUpdate}
                className="flex-1 px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all shadow-lg text-xs font-medium"
              >
                Update Now
              </button>
              <button
                onClick={onDismiss}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors text-xs font-medium"
              >
                Later
              </button>
            </div>
          </div>
          
          <button
            onClick={onDismiss}
            className="flex-shrink-0 p-1 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </div>
    </div>
  );
}
