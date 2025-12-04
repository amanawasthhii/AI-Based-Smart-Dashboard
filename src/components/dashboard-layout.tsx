import { ReactNode, useState } from "react";
import { 
  LayoutDashboard, 
  Activity, 
  Thermometer, 
  Package, 
  FileText, 
  Settings,
  Menu,
  X,
  Microscope,
  User
} from "lucide-react";
import { Button } from "./ui/button";
import { BackendStatus } from "./backend-status";

interface DashboardLayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function DashboardLayout({ children, currentPage, onNavigate }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, gradient: 'from-blue-500 to-cyan-500' },
    { id: 'predictions', label: 'Predictions', icon: Activity, gradient: 'from-purple-500 to-pink-500' },
    { id: 'cold-chain', label: 'Cold Chain', icon: Thermometer, gradient: 'from-orange-500 to-red-500' },
    { id: 'packaging', label: 'Packaging', icon: Package, gradient: 'from-green-500 to-emerald-500' },
    { id: 'reports', label: 'Reports', icon: FileText, gradient: 'from-yellow-500 to-orange-500' },
    { id: 'settings', label: 'Settings', icon: Settings, gradient: 'from-gray-500 to-slate-600' },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-gradient-to-b from-card via-card to-primary/5 border-r border-border relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 bg-[length:200%_100%] animate-[shimmer_3s_linear_infinite] shadow-lg" />
        <style>{`
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
        `}</style>
        
        <div className="p-6 border-b border-border bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg border-2 border-white/20">
              <Microscope className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-foreground bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Spoilage AI</div>
              <div className="text-xs px-2 py-0.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full w-fit">v2.0</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all duration-300 relative overflow-hidden group ${
                  isActive 
                    ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg shadow-${item.gradient.split('-')[1]}-500/50` 
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                {!isActive && (
                  <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                )}
                <Icon className={`w-5 h-5 relative z-10 ${isActive ? 'animate-pulse' : 'group-hover:scale-110 transition-transform'}`} />
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <span className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-card shadow-xl">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Microscope className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-foreground">Spoilage AI</div>
                  <div className="text-xs text-muted-foreground">v2.0</div>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <nav className="p-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
                      isActive 
                        ? 'bg-primary text-white shadow-lg' 
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="bg-card border-b border-border px-6 py-4 backdrop-blur-lg bg-card/80 sticky top-0 z-40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <nav className="hidden md:flex items-center gap-6">
                <button
                  onClick={() => onNavigate('dashboard')}
                  className={`transition-all duration-300 relative ${currentPage === 'dashboard' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  Dashboard
                  {currentPage === 'dashboard' && (
                    <div className="absolute -bottom-4 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
                  )}
                </button>
                <button
                  onClick={() => onNavigate('predictions')}
                  className={`transition-all duration-300 relative ${currentPage === 'predictions' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  Predictions
                  {currentPage === 'predictions' && (
                    <div className="absolute -bottom-4 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
                  )}
                </button>
                <button
                  onClick={() => onNavigate('cold-chain')}
                  className={`transition-all duration-300 relative ${currentPage === 'cold-chain' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  Cold Chain
                  {currentPage === 'cold-chain' && (
                    <div className="absolute -bottom-4 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
                  )}
                </button>
                <button
                  onClick={() => onNavigate('packaging')}
                  className={`transition-all duration-300 relative ${currentPage === 'packaging' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  Packaging
                  {currentPage === 'packaging' && (
                    <div className="absolute -bottom-4 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
                  )}
                </button>
                <button
                  onClick={() => onNavigate('reports')}
                  className={`transition-all duration-300 relative ${currentPage === 'reports' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  Reports
                  {currentPage === 'reports' && (
                    <div className="absolute -bottom-4 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
                  )}
                </button>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <BackendStatus />
              <Button variant="ghost" size="icon" className="rounded-full relative group hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10">
                <User className="w-5 h-5 group-hover:text-primary transition-colors" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full border-2 border-card" />
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto relative">
          {/* Animated background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-purple-500/5 via-pink-500/5 to-transparent" />
            <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-gradient-to-br from-pink-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
          </div>
          <div className="relative z-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}