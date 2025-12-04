import { Card } from "./ui/card";
import { Clock, AlertTriangle, Thermometer, Package, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export function MainDashboard() {
  const infoCards = [
    {
      title: "Remaining Shelf Life",
      value: "48 hours",
      icon: Clock,
      color: "text-chart-1",
      gradient: "from-blue-500 via-cyan-500 to-teal-500",
      bgGradient: "from-blue-500/10 to-cyan-500/10"
    },
    {
      title: "Spoilage Probability",
      value: "32%",
      subtitle: "Low Risk",
      icon: AlertTriangle,
      color: "text-chart-2",
      gradient: "from-emerald-500 via-green-500 to-teal-500",
      bgGradient: "from-emerald-500/10 to-green-500/10"
    },
    {
      title: "Avg Cold Chain Temp",
      value: "6.2°C",
      icon: Thermometer,
      color: "text-chart-4",
      gradient: "from-purple-500 via-pink-500 to-rose-500",
      bgGradient: "from-purple-500/10 to-pink-500/10"
    },
    {
      title: "Packaging Impact Score",
      value: "A+",
      subtitle: "Good",
      icon: Package,
      color: "text-chart-5",
      gradient: "from-orange-500 via-amber-500 to-yellow-500",
      bgGradient: "from-orange-500/10 to-yellow-500/10"
    }
  ];

  return (
    <div className="p-6 md:p-8">
      {/* Hero Section with gradient */}
      <motion.div 
        className="mb-8 p-8 rounded-2xl relative overflow-hidden border-2 border-transparent"
        style={{
          background: 'linear-gradient(135deg, rgba(168,85,247,0.15) 0%, rgba(236,72,153,0.15) 25%, rgba(59,130,246,0.15) 50%, rgba(16,185,129,0.15) 75%, rgba(245,158,11,0.15) 100%)',
          backgroundSize: '200% 200%',
          animation: 'gradient 10s ease infinite'
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-blue-500/20 via-cyan-500/20 to-transparent rounded-full blur-3xl" />
        <div className="relative z-10">
          <h1 className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            Today's Spoilage Risk Overview
          </h1>
          <p className="text-muted-foreground mt-2 flex items-center gap-2">
            Real-time standardization powered by AI models 
            <span className="inline-flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-yellow-500 animate-pulse" />
              <span className="text-xs px-2 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full shadow-lg">Live</span>
            </span>
          </p>
        </div>
      </motion.div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {infoCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={`p-6 shadow-lg hover:shadow-2xl transition-all duration-300 bg-gradient-to-br ${card.bgGradient} relative overflow-hidden group cursor-pointer border-2 border-transparent hover:border-white hover:scale-105`}
                style={{
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(255, 255, 255, 0.1)'
                }}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.bgGradient} rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 opacity-50`} />
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${card.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className={`text-4xl mb-1 bg-gradient-to-br ${card.gradient} bg-clip-text text-transparent`}>
                    {card.value}
                  </div>
                  <div className="text-muted-foreground text-sm">{card.title}</div>
                  {card.subtitle && (
                    <div className={`text-xs mt-2 flex items-center gap-1 px-2 py-1 bg-gradient-to-r ${card.gradient} text-white rounded-full w-fit`}>
                      <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                      {card.subtitle}
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary/10" 
            style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
            <h3 className="mb-4 flex items-center gap-2">
              Recent Samples
              <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">Live</span>
            </h3>
          <div className="space-y-4">
            {[
              { name: 'Fresh Milk', time: '2 hours ago', risk: 'Low' },
              { name: 'Cut Vegetables', time: '4 hours ago', risk: 'Medium' },
              { name: 'Raw Chicken', time: '6 hours ago', risk: 'High' },
            ].map((sample, idx) => (
              <div key={idx} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                <div>
                  <div className="text-foreground">{sample.name}</div>
                  <div className="text-xs text-muted-foreground">{sample.time}</div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs ${
                  sample.risk === 'Low' ? 'bg-chart-2/20 text-chart-2' :
                  sample.risk === 'Medium' ? 'bg-chart-5/20 text-chart-5' :
                  'bg-destructive/20 text-destructive'
                }`}>
                  {sample.risk}
                </div>
              </div>
            ))}
          </div>
        </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary/10" 
            style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
            <h3 className="mb-4 flex items-center gap-2">
              System Alerts
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-destructive"></span>
              </span>
            </h3>
          <div className="space-y-4">
            {[
              { message: 'Temperature spike detected in Cold Chain #3', severity: 'high' },
              { message: 'Shelf life prediction updated for 3 items', severity: 'low' },
              { message: 'New packaging recommendation available', severity: 'medium' },
            ].map((alert, idx) => (
              <div key={idx} className="flex items-start gap-3 py-3 border-b border-border last:border-0">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  alert.severity === 'high' ? 'bg-destructive' :
                  alert.severity === 'medium' ? 'bg-chart-5' :
                  'bg-chart-2'
                }`} />
                <div className="flex-1 text-sm text-muted-foreground">{alert.message}</div>
              </div>
            ))}
          </div>
        </Card>
        </motion.div>
      </div>
    </div>
  );
}
