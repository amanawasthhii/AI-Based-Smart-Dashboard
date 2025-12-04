import { useState, useEffect } from 'react';
import { Badge } from './ui/badge';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { checkBackendConnection } from '../services/api';

export function BackendStatus() {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkConnection = async () => {
      setIsChecking(true);
      const connected = await checkBackendConnection();
      setIsConnected(connected);
      setIsChecking(false);
    };

    // Check immediately
    checkConnection();

    // Check every 30 seconds
    const interval = setInterval(checkConnection, 30000);

    return () => clearInterval(interval);
  }, []);

  if (isChecking) {
    return (
      <Badge variant="outline" className="border-blue-300 text-blue-700 flex items-center gap-1">
        <Loader2 className="w-3 h-3 animate-spin" />
        Checking...
      </Badge>
    );
  }

  if (isConnected) {
    return (
      <Badge className="bg-green-500 text-white border-0 flex items-center gap-1">
        <CheckCircle className="w-3 h-3" />
        Backend Connected
      </Badge>
    );
  }

  return (
    <Badge variant="outline" className="border-red-300 text-red-700 flex items-center gap-1">
      <XCircle className="w-3 h-3" />
      Backend Offline
    </Badge>
  );
}
