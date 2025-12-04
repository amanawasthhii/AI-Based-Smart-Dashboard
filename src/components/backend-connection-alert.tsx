import { useState, useEffect } from 'react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Button } from './ui/button';
import { AlertCircle, CheckCircle, Terminal, RefreshCw } from 'lucide-react';
import { checkBackendConnection, API_BASE_URL } from '../services/api';
import { motion, AnimatePresence } from 'motion/react';

export function BackendConnectionAlert() {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkConnection = async () => {
    setIsChecking(true);
    const connected = await checkBackendConnection();
    setIsConnected(connected);
    setIsChecking(false);
  };

  useEffect(() => {
    checkConnection();
    const interval = setInterval(checkConnection, 30000);
    return () => clearInterval(interval);
  }, []);

  if (isConnected) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="mb-6"
        >
          <Alert className="bg-green-50 border-green-300">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertTitle className="text-green-900">Backend Connected</AlertTitle>
            <AlertDescription className="text-green-700">
              Python Flask backend is running on {API_BASE_URL.replace(/\/api\/?$/, '')}
            </AlertDescription>
          </Alert>
        </motion.div>
      </AnimatePresence>
    );
  }

  if (isConnected === false) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="mb-6"
        >
          <Alert className="bg-red-50 border-red-300">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertTitle className="text-red-900">Backend Not Running</AlertTitle>
            <AlertDescription className="text-red-700">
              <p className="mb-3">
                The Python backend server is not running. Please start it to use real AI predictions.
              </p>
              
              <div className="bg-red-100 border border-red-200 rounded-lg p-4 mb-3">
                <div className="flex items-start gap-2 mb-2">
                  <Terminal className="w-4 h-4 text-red-700 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-red-900 mb-1">Quick Start:</p>
                    <div className="bg-slate-900 text-green-400 rounded p-2 text-xs font-mono">
                      <div>cd src/backend</div>
                      <div>python -m venv venv</div>
                      <div># On Windows: venv\Scripts\activate</div>
                      <div># On Mac/Linux: source venv/bin/activate</div>
                          <div>pip install -r requirements.txt</div>
                          <div>python run.py</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  onClick={checkConnection}
                  disabled={isChecking}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  <RefreshCw className={`w-3 h-3 mr-1 ${isChecking ? 'animate-spin' : ''}`} />
                  {isChecking ? 'Checking...' : 'Retry Connection'}
                </Button>
                <span className="text-xs text-red-600">
                  System will use demo mode until backend is connected
                </span>
              </div>
            </AlertDescription>
          </Alert>
        </motion.div>
      </AnimatePresence>
    );
  }

  return null;
}
