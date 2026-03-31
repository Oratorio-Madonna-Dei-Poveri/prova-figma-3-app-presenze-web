import { Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function SyncIndicator() {
  const { isOnline, isSyncing } = useApp();

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border">
      {isSyncing ? (
        <>
          <RefreshCw className="w-4 h-4 animate-spin text-primary" />
          <span className="text-sm">Sincronizzazione...</span>
        </>
      ) : isOnline ? (
        <>
          <Wifi className="w-4 h-4 text-green-600" />
          <span className="text-sm text-muted-foreground">Online</span>
        </>
      ) : (
        <>
          <WifiOff className="w-4 h-4 text-orange-600" />
          <span className="text-sm text-muted-foreground">Offline</span>
        </>
      )}
    </div>
  );
}
