import { Card } from "./ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { TrendingUp, TrendingDown, AlertTriangle, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export function ColdChainPage() {
  const temperatureData = [
    { time: '00:00', temp: 4.2, humidity: 65 },
    { time: '02:00', temp: 4.5, humidity: 67 },
    { time: '04:00', temp: 5.1, humidity: 68 },
    { time: '06:00', temp: 6.8, humidity: 70 },
    { time: '08:00', temp: 5.5, humidity: 66 },
    { time: '10:00', temp: 4.8, humidity: 64 },
    { time: '12:00', temp: 7.2, humidity: 72 },
    { time: '14:00', temp: 6.1, humidity: 69 },
    { time: '16:00', temp: 5.3, humidity: 67 },
    { time: '18:00', temp: 4.9, humidity: 65 },
    { time: '20:00', temp: 4.4, humidity: 63 },
    { time: '22:00', temp: 4.1, humidity: 64 },
    { time: '24:00', temp: 4.3, humidity: 65 },
  ];

  const abuseEvents = [
    { time: '06:30', temp: '8.2°C', duration: '15 min', severity: 'medium' },
    { time: '12:15', temp: '9.5°C', duration: '22 min', severity: 'high' },
    { time: '18:45', temp: '7.8°C', duration: '10 min', severity: 'low' },
  ];

  return (
    <div className="p-6 md:p-8">
      <motion.div 
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-2">
          Cold Chain Monitoring
          <Sparkles className="w-8 h-8 text-accent animate-pulse" />
        </h1>
        <p className="text-muted-foreground mt-2 flex items-center gap-2">
          Real-time temperature and humidity analytics
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
        </p>
      </motion.div>

      {/* KPI Tiles */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-4 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-destructive/20 cursor-pointer" 
            style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
            <div className="text-sm text-muted-foreground mb-1">Max Temp</div>
            <div className="flex items-end gap-2">
              <div className="text-2xl text-destructive">7.2°C</div>
              <TrendingUp className="w-4 h-4 text-destructive mb-1" />
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-4 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-chart-2/20 cursor-pointer" 
            style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
            <div className="text-sm text-muted-foreground mb-1">Min Temp</div>
            <div className="flex items-end gap-2">
              <div className="text-2xl text-chart-2">4.1°C</div>
              <TrendingDown className="w-4 h-4 text-chart-2 mb-1" />
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-4 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary/20 cursor-pointer" 
            style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
            <div className="text-sm text-muted-foreground mb-1">Avg Temp</div>
            <div className="text-2xl text-primary">5.3°C</div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-4 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-chart-5/20 cursor-pointer" 
            style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
            <div className="text-sm text-muted-foreground mb-1">Temp Spikes</div>
            <div className="flex items-end gap-2">
              <div className="text-2xl text-chart-5">3</div>
              <AlertTriangle className="w-4 h-4 text-chart-5 mb-1" />
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Temperature Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="p-6 mb-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary/10" 
          style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
          <h3 className="mb-4 flex items-center gap-2">
            Temperature - Last 24 Hours
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={temperatureData}>
              <defs>
                <linearGradient id="colorTempMain" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1D9BF0" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#1D9BF0" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3F2FD" />
              <XAxis dataKey="time" />
              <YAxis domain={[0, 10]} label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Area type="monotone" dataKey="temp" stroke="#1D9BF0" strokeWidth={3} fill="url(#colorTempMain)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>

      {/* Humidity Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="p-6 mb-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-accent/10" 
          style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
          <h3 className="mb-4 flex items-center gap-2">
            Humidity Variations
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={temperatureData}>
              <defs>
                <linearGradient id="colorHumidity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#13DAC6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#13DAC6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3F2FD" />
              <XAxis dataKey="time" />
              <YAxis domain={[60, 75]} label={{ value: 'Humidity (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Area type="monotone" dataKey="humidity" stroke="#13DAC6" strokeWidth={3} fill="url(#colorHumidity)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>

      {/* Temperature Abuse Events & Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="p-6 shadow-lg hover:shadow-xl transition-all duration-300" 
            style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
            <h3 className="mb-6">Temperature Abuse Timeline</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border"></div>
              
              <div className="space-y-6">
                {abuseEvents.map((event, idx) => (
                  <div key={idx} className="relative pl-14">
                    <div className={`absolute left-4 w-4 h-4 rounded-full ${
                      event.severity === 'high' ? 'bg-destructive' :
                      event.severity === 'medium' ? 'bg-chart-5' :
                      'bg-chart-2'
                    }`} style={{ left: '1.25rem' }}></div>
                    
                    <div className="bg-secondary/50 rounded-lg p-4 border border-border hover:bg-secondary transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-foreground">{event.time}</div>
                        <div className={`px-2 py-1 rounded text-xs ${
                          event.severity === 'high' ? 'bg-destructive/20 text-destructive' :
                          event.severity === 'medium' ? 'bg-chart-5/20 text-chart-5' :
                          'bg-chart-2/20 text-chart-2'
                        }`}>
                          {event.severity}
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Peak: {event.temp} • Duration: {event.duration}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card className="p-6 shadow-lg hover:shadow-xl transition-all duration-300" 
            style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
            <h3 className="mb-4">Notes</h3>
            <div className="space-y-4">
              <div className="p-3 bg-secondary/50 rounded-lg border border-border hover:bg-secondary transition-colors cursor-pointer">
                <div className="text-sm text-muted-foreground mb-1">Today, 12:30</div>
                <div className="text-sm">Door left open during restocking</div>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg border border-border hover:bg-secondary transition-colors cursor-pointer">
                <div className="text-sm text-muted-foreground mb-1">Today, 06:45</div>
                <div className="text-sm">Refrigeration unit maintenance</div>
              </div>
              <div className="p-3 bg-secondary/50 rounded-lg border border-border hover:bg-secondary transition-colors cursor-pointer">
                <div className="text-sm text-muted-foreground mb-1">Yesterday</div>
                <div className="text-sm">All systems normal</div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
