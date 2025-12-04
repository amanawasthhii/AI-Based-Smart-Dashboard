import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { 
  Terminal, 
  CheckCircle, 
  Copy, 
  ChevronRight,
  AlertTriangle,
  Rocket
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { API_BASE_URL } from '../services/api';

export function BackendStartupGuide() {
  const [copiedStep, setCopiedStep] = useState<number | null>(null);

  const copyCommand = (command: string, stepNumber: number) => {
    navigator.clipboard.writeText(command);
    setCopiedStep(stepNumber);
    toast.success('Copied! Paste it in your terminal');
    setTimeout(() => setCopiedStep(null), 2000);
  };

  return (
    <Card className="p-8 border-4 border-red-500 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 shadow-2xl">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-500 mb-4 animate-pulse">
          <AlertTriangle className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-4xl mb-2">⚠️ Backend Not Running!</h1>
        <p className="text-xl text-red-700">
          The Python Flask server is not started. Follow these steps to fix it:
        </p>
      </div>

        <Alert className="mb-6 bg-red-100 border-red-400">
        <AlertTriangle className="h-5 w-5 text-red-600" />
        <AlertTitle className="text-red-900 text-lg">What This Error Means:</AlertTitle>
        <AlertDescription className="text-red-800 text-base">
          Your browser is trying to connect to <code className="bg-red-200 px-2 py-1 rounded">{API_BASE_URL.replace(/\/api\/?$/, '')}</code> but nothing is listening there.
          You need to start the Python backend server first!
        </AlertDescription>
      </Alert>

      <div className="space-y-4 mb-6">
        <h2 className="text-2xl flex items-center gap-2">
          <Terminal className="w-6 h-6 text-blue-600" />
          Step-by-Step Instructions
        </h2>

        {/* Step 1 */}
        <div className="bg-white p-4 rounded-lg border-2 border-blue-300 shadow">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              1
            </div>
            <div className="flex-1">
              <h3 className="text-lg mb-2">Open Terminal/Command Prompt</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• <strong>Windows:</strong> Press <kbd className="px-2 py-1 bg-slate-200 rounded">Win + R</kbd>, type <code>cmd</code>, press Enter</li>
                <li>• <strong>Mac:</strong> Press <kbd className="px-2 py-1 bg-slate-200 rounded">Cmd + Space</kbd>, type <code>Terminal</code></li>
                <li>• <strong>Linux:</strong> Press <kbd className="px-2 py-1 bg-slate-200 rounded">Ctrl + Alt + T</kbd></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-white p-4 rounded-lg border-2 border-blue-300 shadow">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              2
            </div>
            <div className="flex-1">
              <h3 className="text-lg mb-2">Navigate to Backend Folder</h3>
              <p className="text-sm text-muted-foreground mb-2">
                You need to be in your project's backend folder. Click to copy and paste in terminal:
              </p>
              <div className="space-y-2">
                <div className="bg-slate-900 text-green-400 p-3 rounded font-mono text-sm flex items-center justify-between group">
                  <span>cd src/backend</span>
                  <Button
                    size="sm"
                    onClick={() => copyCommand('cd src/backend', 2)}
                    className={copiedStep === 2 ? 'bg-green-600' : ''}
                  >
                    {copiedStep === 2 ? (
                      <>
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 mr-1" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
                <Alert className="bg-yellow-50 border-yellow-300">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-800 text-sm">
                    <strong>Important:</strong> If you get "No such file or directory", you're not in your project folder!
                    First navigate to where you saved this project, THEN run <code>cd src/backend</code>
                  </AlertDescription>
                </Alert>
              </div>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white p-4 rounded-lg border-2 border-blue-300 shadow">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              3
            </div>
            <div className="flex-1">
              <h3 className="text-lg mb-2">Create Virtual Environment (First Time Only)</h3>
              <div className="bg-slate-900 text-green-400 p-3 rounded font-mono text-sm flex items-center justify-between group mb-2">
                <span>python -m venv venv</span>
                <Button
                  size="sm"
                  onClick={() => copyCommand('python -m venv venv', 3)}
                  className={copiedStep === 3 ? 'bg-green-600' : ''}
                >
                  {copiedStep === 3 ? (
                    <>
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                ⏳ Wait 10-30 seconds for this to complete.
              </p>
              <Alert className="mt-2 bg-blue-50 border-blue-300">
                <AlertDescription className="text-blue-800 text-sm">
                  If you get "python: command not found", try <code className="bg-blue-100 px-1 rounded">python3 -m venv venv</code> instead
                </AlertDescription>
              </Alert>
            </div>
          </div>
        </div>

        {/* Step 4 */}
        <div className="bg-white p-4 rounded-lg border-2 border-blue-300 shadow">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              4
            </div>
            <div className="flex-1">
              <h3 className="text-lg mb-2">Activate Virtual Environment</h3>
              <p className="text-sm text-muted-foreground mb-2">Choose your operating system:</p>
              
              <div className="space-y-2">
                <div>
                  <p className="text-sm font-medium mb-1">Windows:</p>
                  <div className="bg-slate-900 text-green-400 p-3 rounded font-mono text-sm flex items-center justify-between group">
                    <span>venv\Scripts\activate</span>
                    <Button
                      size="sm"
                      onClick={() => copyCommand('venv\\Scripts\\activate', 41)}
                      className={copiedStep === 41 ? 'bg-green-600' : ''}
                    >
                      {copiedStep === 41 ? (
                        <>
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 mr-1" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-1">Mac/Linux:</p>
                  <div className="bg-slate-900 text-green-400 p-3 rounded font-mono text-sm flex items-center justify-between group">
                    <span>source venv/bin/activate</span>
                    <Button
                      size="sm"
                      onClick={() => copyCommand('source venv/bin/activate', 42)}
                      className={copiedStep === 42 ? 'bg-green-600' : ''}
                    >
                      {copiedStep === 42 ? (
                        <>
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 mr-1" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                <Alert className="bg-green-50 border-green-300">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800 text-sm">
                    <strong>Success sign:</strong> You'll see <code className="bg-green-100 px-1 rounded">(venv)</code> appear at the start of your terminal line
                  </AlertDescription>
                </Alert>
              </div>
            </div>
          </div>
        </div>

        {/* Step 5 */}
        <div className="bg-white p-4 rounded-lg border-2 border-blue-300 shadow">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              5
            </div>
            <div className="flex-1">
              <h3 className="text-lg mb-2">Install Dependencies (First Time Only)</h3>
              <div className="bg-slate-900 text-green-400 p-3 rounded font-mono text-sm flex items-center justify-between group mb-2">
                <span>pip install -r requirements.txt</span>
                <Button
                  size="sm"
                  onClick={() => copyCommand('pip install -r requirements.txt', 5)}
                  className={copiedStep === 5 ? 'bg-green-600' : ''}
                >
                  {copiedStep === 5 ? (
                    <>
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                ⏳ This takes 1-2 minutes. You'll see packages being downloaded.
              </p>
            </div>
          </div>
        </div>

        {/* Step 6 - FINAL STEP */}
        <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-4 rounded-lg border-4 border-green-500 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold animate-pulse">
              6
            </div>
            <div className="flex-1">
              <h3 className="text-xl mb-2 flex items-center gap-2">
                <Rocket className="w-6 h-6 text-green-600" />
                Start the Backend Server!
              </h3>
              <div className="bg-slate-900 text-green-400 p-4 rounded font-mono flex items-center justify-between group mb-3">
                <span className="text-base">python run.py</span>
                <Button
                  size="lg"
                  onClick={() => copyCommand('python run.py', 6)}
                  className={copiedStep === 6 ? 'bg-green-600' : 'bg-green-600 hover:bg-green-700'}
                >
                  {copiedStep === 6 ? (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy & Run This!
                    </>
                  )}
                </Button>
              </div>
              <Alert className="bg-green-50 border-green-400">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertTitle className="text-green-900">Success! You'll see:</AlertTitle>
                <AlertDescription className="text-green-800">
                  <pre className="mt-2 text-xs bg-slate-900 text-green-400 p-3 rounded overflow-auto">
{`====================================
AI-Based Smart Spoilage System
Backend API Server
====================================
* Running on ${API_BASE_URL.replace(/\/api\/?$/, '')}`}
                  </pre>
                  <p className="mt-2 font-bold">⚠️ DO NOT CLOSE THE TERMINAL! Keep it running.</p>
                </AlertDescription>
              </Alert>
            </div>
          </div>
        </div>
      </div>

      <Alert className="bg-blue-50 border-blue-300 mb-4">
        <AlertDescription className="text-blue-900">
          <h3 className="font-bold mb-2">What to do after starting:</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm">
            <li>Keep the terminal window OPEN (the backend is running there)</li>
            <li>Come back to this application and refresh the page (Ctrl+Shift+R)</li>
            <li>You should see a green "✅ Backend Connected" badge</li>
            <li>This error screen will disappear automatically</li>
            <li>All features will now work with real Python AI!</li>
          </ol>
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-4 bg-yellow-50 border-yellow-300">
          <h3 className="font-bold mb-2 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            Common Issues
          </h3>
          <div className="text-sm space-y-2">
            <div>
              <p className="font-medium">❌ "cd: backend: No such file"</p>
              <p className="text-muted-foreground">You're not in your project folder. Navigate there first!</p>
            </div>
            <div>
              <p className="font-medium">❌ "python: command not found"</p>
              <p className="text-muted-foreground">Use <code className="bg-yellow-100 px-1">python3</code> instead of <code>python</code></p>
            </div>
            <div>
              <p className="font-medium">❌ "Port 5000 already in use"</p>
              <p className="text-muted-foreground">Something else is using port 5000. Restart your computer or kill the process.</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-green-50 border-green-300">
          <h3 className="font-bold mb-2 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Success Indicators
          </h3>
          <div className="text-sm space-y-2">
              <div className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <p>Terminal shows "Running on {API_BASE_URL.replace(/\/api\/?$/, '')}"</p>
            </div>
            <div className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <p>You see <code className="bg-green-100 px-1">(venv)</code> in your terminal</p>
            </div>
            <div className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <p>App shows green "Backend Connected" badge</p>
            </div>
            <div className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <p>{API_BASE_URL}/health shows JSON</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6 text-center">
        <Button
          onClick={() => window.open(`${API_BASE_URL}/health`, '_blank')}
          variant="outline"
          className="border-blue-600 text-blue-600 hover:bg-blue-50"
        >
          Test Backend in Browser
        </Button>
      </div>
    </Card>
  );
}
