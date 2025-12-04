import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { 
  Terminal, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Copy, 
  ExternalLink,
  RefreshCw,
  Server,
  Wifi
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { checkHealth, API_BASE_URL } from '../services/api';

interface BackendDiagnosticProps {
  onRetry?: () => void;
}

export function BackendDiagnostic({ onRetry }: BackendDiagnosticProps) {
  const [isChecking, setIsChecking] = useState(false);
  const [diagnosticResults, setDiagnosticResults] = useState<any>(null);

  const runDiagnostics = async () => {
    setIsChecking(true);
    const results: any = {
      timestamp: new Date().toISOString(),
      checks: []
    };

    // Check 1: Use configured API_BASE_URL / health check
    try {
      const health = await checkHealth();
      if (health && health.success) {
        results.checks.push({
          name: 'Backend Server',
          status: 'success',
          message: `✅ Backend is running!`,
          details: JSON.stringify(health.data || {}, null, 2),
        });
      } else {
        results.checks.push({
          name: 'Backend Server',
          status: 'error',
          message: `❌ Backend health check failed`,
          details: health && health.error ? health.error : 'No response',
          solution: `Try starting backend: cd src/backend && python run.py`,
        });
      }
    } catch (error: any) {
      results.checks.push({
        name: 'Backend Server',
        status: 'error',
        message: '❌ Cannot connect to backend',
        details: error?.message || String(error),
        solution: 'The Python backend is not running. Start it with: cd src/backend && python run.py',
      });
    }

    // Check 2: Alternative localhost
    try {
      const altUrl = API_BASE_URL.replace('localhost', '127.0.0.1');
      const response = await fetch(`${altUrl}/health`.replace('//api/health', '/health'));
      if (response.ok) {
        results.checks.push({
          name: 'Alternative Address (127.0.0.1)',
          status: 'success',
          message: '✅ Backend accessible via 127.0.0.1',
        });
      }
    } catch (error) {
      results.checks.push({
        name: 'Alternative Address (127.0.0.1)',
        status: 'error',
        message: '❌ Not accessible via 127.0.0.1',
      });
    }

    // Check 3: CORS
    results.checks.push({
      name: 'CORS Configuration',
      status: 'info',
      message: '⚠️ If backend is running but requests fail, check CORS settings',
      details: 'Backend should have flask-cors installed and configured'
    });

    setDiagnosticResults(results);
    setIsChecking(false);
  };

  const copyCommand = (command: string) => {
    navigator.clipboard.writeText(command);
    toast.success('Copied to clipboard!');
  };

  const openInBrowser = () => {
    window.open(`${API_BASE_URL}/health`, '_blank');
  };

  return (
    <Card className="p-6 border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="flex items-center gap-3 mb-4">
        <Server className="w-6 h-6 text-orange-600" />
        <h2 className="text-2xl">Backend Connection Diagnostics</h2>
      </div>

      <Alert className="mb-6 bg-yellow-50 border-yellow-300">
        <AlertCircle className="h-4 w-4 text-yellow-600" />
        <AlertTitle className="text-yellow-900">Backend Connection Failed</AlertTitle>
        <AlertDescription className="text-yellow-800">
          The system cannot connect to the Python Flask backend at {API_BASE_URL.replace(/\/api\/?$/, '')}
        </AlertDescription>
      </Alert>

      {/* Quick Fix Section */}
      <div className="mb-6">
        <h3 className="text-lg mb-3 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-blue-600" />
          Quick Fix: Start the Backend
        </h3>
        
        <div className="space-y-3">
          <div className="bg-slate-900 text-green-400 rounded-lg p-4 font-mono text-sm">
            <div className="text-slate-400 mb-2"># Step 1: Navigate to backend folder</div>
            <div className="flex items-center justify-between group">
              <span>cd src/backend</span>
              <Button
                size="sm"
                variant="ghost"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => copyCommand('cd src/backend')}
              >
                <Copy className="w-3 h-3" />
              </Button>
            </div>

            <div className="text-slate-400 mt-4 mb-2"># Step 2: Create virtual environment (first time only)</div>
            <div className="flex items-center justify-between group">
              <span>python -m venv venv</span>
              <Button
                size="sm"
                variant="ghost"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => copyCommand('python -m venv venv')}
              >
                <Copy className="w-3 h-3" />
              </Button>
            </div>

            <div className="text-slate-400 mt-4 mb-2"># Step 3: Activate virtual environment</div>
            <div className="flex items-center justify-between group">
              <span className="text-cyan-400"># Windows:</span>
            </div>
            <div className="flex items-center justify-between group mb-2">
              <span>venv\Scripts\activate</span>
              <Button
                size="sm"
                variant="ghost"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => copyCommand('venv\\Scripts\\activate')}
              >
                <Copy className="w-3 h-3" />
              </Button>
            </div>
            <div className="flex items-center justify-between group">
              <span className="text-cyan-400"># macOS/Linux:</span>
            </div>
            <div className="flex items-center justify-between group">
              <span>source venv/bin/activate</span>
              <Button
                size="sm"
                variant="ghost"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => copyCommand('source venv/bin/activate')}
              >
                <Copy className="w-3 h-3" />
              </Button>
            </div>

            <div className="text-slate-400 mt-4 mb-2"># Step 4: Install dependencies (first time only)</div>
            <div className="flex items-center justify-between group">
              <span>pip install -r requirements.txt</span>
              <Button
                size="sm"
                variant="ghost"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => copyCommand('pip install -r requirements.txt')}
              >
                <Copy className="w-3 h-3" />
              </Button>
            </div>

            <div className="text-slate-400 mt-4 mb-2"># Step 5: Run the backend</div>
            <div className="flex items-center justify-between group">
              <span>python run.py</span>
              <Button
                size="sm"
                variant="ghost"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => copyCommand('python run.py')}
              >
                <Copy className="w-3 h-3" />
              </Button>
            </div>
          </div>

          <Alert className="bg-blue-50 border-blue-300">
            <AlertCircle className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-800">
              <strong>If "python" doesn't work:</strong> Try replacing "python" with "python3" and "pip" with "pip3"
            </AlertDescription>
          </Alert>
        </div>
      </div>

      {/* Diagnostic Tools */}
      <div className="mb-6">
        <h3 className="text-lg mb-3 flex items-center gap-2">
          <Wifi className="w-5 h-5 text-purple-600" />
          Connection Tests
        </h3>
        
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={runDiagnostics}
            disabled={isChecking}
            className="bg-purple-600 hover:bg-purple-700"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isChecking ? 'animate-spin' : ''}`} />
            {isChecking ? 'Running Tests...' : 'Run Connection Test'}
          </Button>

          <Button
            onClick={openInBrowser}
            variant="outline"
            className="border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Test in Browser
          </Button>
        </div>
      </div>

      {/* Diagnostic Results */}
      {diagnosticResults && (
        <div className="space-y-3">
          <h3 className="text-lg mb-3">Diagnostic Results:</h3>
          {diagnosticResults.checks.map((check: any, index: number) => (
            <Alert
              key={index}
              className={
                check.status === 'success'
                  ? 'bg-green-50 border-green-300'
                  : check.status === 'error'
                  ? 'bg-red-50 border-red-300'
                  : 'bg-blue-50 border-blue-300'
              }
            >
              {check.status === 'success' ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : check.status === 'error' ? (
                <XCircle className="h-4 w-4 text-red-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-blue-600" />
              )}
              <AlertTitle
                className={
                  check.status === 'success'
                    ? 'text-green-900'
                    : check.status === 'error'
                    ? 'text-red-900'
                    : 'text-blue-900'
                }
              >
                {check.name}
              </AlertTitle>
              <AlertDescription
                className={
                  check.status === 'success'
                    ? 'text-green-700'
                    : check.status === 'error'
                    ? 'text-red-700'
                    : 'text-blue-700'
                }
              >
                <p>{check.message}</p>
                {check.details && (
                  <pre className="mt-2 text-xs bg-white/50 p-2 rounded overflow-auto">
                    {check.details}
                  </pre>
                )}
                {check.solution && (
                  <div className="mt-2 p-2 bg-white/50 rounded">
                    <strong>Solution:</strong> {check.solution}
                  </div>
                )}
              </AlertDescription>
            </Alert>
          ))}
        </div>
      )}

      {/* Common Issues */}
      <div className="mt-6">
        <h3 className="text-lg mb-3">Common Issues & Solutions:</h3>
        <div className="space-y-2 text-sm">
          <details className="bg-white p-3 rounded border">
            <summary className="cursor-pointer font-medium">
              ❌ "python: command not found"
            </summary>
            <div className="mt-2 text-muted-foreground">
              <p>Try using <code className="bg-slate-100 px-2 py-1 rounded">python3</code> instead:</p>
              <code className="block bg-slate-900 text-green-400 p-2 rounded mt-2">
                python3 -m venv venv<br/>
                python3 run.py
              </code>
            </div>
          </details>

          <details className="bg-white p-3 rounded border">
            <summary className="cursor-pointer font-medium">
              ❌ "No module named 'flask'"
            </summary>
            <div className="mt-2 text-muted-foreground">
              <p>Make sure you activated the virtual environment and installed dependencies:</p>
              <code className="block bg-slate-900 text-green-400 p-2 rounded mt-2">
                source venv/bin/activate  # or venv\Scripts\activate on Windows<br/>
                pip install -r requirements.txt
              </code>
            </div>
          </details>

          <details className="bg-white p-3 rounded border">
            <summary className="cursor-pointer font-medium">
              ❌ "Port 5000 already in use"
            </summary>
            <div className="mt-2 text-muted-foreground">
              <p><strong>Windows:</strong></p>
              <code className="block bg-slate-900 text-green-400 p-2 rounded mt-1">
                netstat -ano | findstr :5000<br/>
                taskkill /PID &lt;number&gt; /F
              </code>
              <p className="mt-2"><strong>macOS/Linux:</strong></p>
              <code className="block bg-slate-900 text-green-400 p-2 rounded mt-1">
                lsof -ti:5000 | xargs kill -9
              </code>
            </div>
          </details>

          <details className="bg-white p-3 rounded border">
            <summary className="cursor-pointer font-medium">
              ❌ "Access denied" or "Permission denied"
            </summary>
            <div className="mt-2 text-muted-foreground">
              <p>Try running with administrator/sudo privileges:</p>
              <code className="block bg-slate-900 text-green-400 p-2 rounded mt-2">
                sudo python run.py  # macOS/Linux
              </code>
              <p className="mt-2">Or run Command Prompt/Terminal as Administrator (Windows)</p>
            </div>
          </details>

          <details className="bg-white p-3 rounded border">
            <summary className="cursor-pointer font-medium">
              ✅ Backend is running but still getting errors
            </summary>
            <div className="mt-2 text-muted-foreground">
              <p>Try these steps:</p>
              <ol className="list-decimal list-inside space-y-1 mt-2">
                <li>Stop backend (Ctrl+C)</li>
                <li>Restart backend: <code className="bg-slate-100 px-1">python run.py</code></li>
                <li>Clear browser cache and refresh this page</li>
                <li>Check if firewall is blocking localhost connections</li>
                <li>Try accessing <code className="bg-slate-100 px-1">{API_BASE_URL}/health</code> in your browser</li>
              </ol>
            </div>
          </details>
        </div>
      </div>

      {/* Success Indicators */}
      <Alert className="mt-6 bg-green-50 border-green-300">
        <CheckCircle className="h-4 w-4 text-green-600" />
        <AlertTitle className="text-green-900">When Everything Works, You'll See:</AlertTitle>
        <AlertDescription className="text-green-700">
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Terminal shows: "Running on {API_BASE_URL.replace(/\/api\/?$/, '')}"</li>
            <li>Green "Backend Connected" badge in top-right corner</li>
            <li>{API_BASE_URL}/health shows JSON response</li>
            <li>This diagnostic page disappears automatically</li>
          </ul>
        </AlertDescription>
      </Alert>
    </Card>
  );
}