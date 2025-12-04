import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

export function PackagingPage() {
  const [selectedPackaging, setSelectedPackaging] = useState<string | null>(null);

  const packagingOptions = [
    {
      id: 'map',
      name: 'MAP',
      fullName: 'Modified Atmosphere',
      otr: '5-10 cc/m²/day',
      mvtr: '2-5 g/m²/day',
      shelfLife: '+120%',
      color: 'chart-1',
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      bgColor: 'bg-blue-500/10'
    },
    {
      id: 'vacuum',
      name: 'Vacuum',
      fullName: 'Vacuum Sealed',
      otr: '1-3 cc/m²/day',
      mvtr: '1-2 g/m²/day',
      shelfLife: '+150%',
      color: 'chart-2',
      gradient: 'from-purple-500 via-violet-500 to-indigo-500',
      bgColor: 'bg-purple-500/10'
    },
    {
      id: 'ldpe',
      name: 'LDPE',
      fullName: 'Low-Density PE',
      otr: '1500-2500 cc/m²/day',
      mvtr: '15-20 g/m²/day',
      shelfLife: '+30%',
      color: 'chart-3',
      gradient: 'from-orange-500 via-amber-500 to-yellow-500',
      bgColor: 'bg-orange-500/10'
    },
    {
      id: 'tetrapak',
      name: 'TetraPak',
      fullName: 'Aseptic Packaging',
      otr: '<0.1 cc/m²/day',
      mvtr: '<0.5 g/m²/day',
      shelfLife: '+300%',
      color: 'chart-4',
      gradient: 'from-emerald-500 via-green-500 to-teal-500',
      bgColor: 'bg-emerald-500/10'
    },
    {
      id: 'hdpe',
      name: 'HDPE',
      fullName: 'High-Density PE',
      otr: '300-500 cc/m²/day',
      mvtr: '4-8 g/m²/day',
      shelfLife: '+50%',
      color: 'chart-5'
    },
  ];

  const comparisonData = [
    { name: 'MAP', shelfLife: 120 },
    { name: 'Vacuum', shelfLife: 150 },
    { name: 'LDPE', shelfLife: 30 },
    { name: 'TetraPak', shelfLife: 300 },
    { name: 'HDPE', shelfLife: 50 },
  ];

  return (
    <div className="p-6 md:p-8">
      <motion.div 
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Packaging Impact Simulator
        </h1>
        <p className="text-muted-foreground mt-2 flex items-center gap-2">
          Compare packaging types and their effect on shelf life
          <Sparkles className="w-4 h-4 text-accent" />
        </p>
      </motion.div>

      {/* Packaging Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {packagingOptions.map((pkg, index) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card
              className={`p-4 cursor-pointer transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden ${
                selectedPackaging === pkg.id 
                  ? `ring-2 ring-offset-2 bg-gradient-to-br ${pkg.bgColor} ${pkg.gradient.split(' ')[0]} border-2` 
                  : `hover:bg-gradient-to-br ${pkg.bgColor}`
              }`}
              style={{ 
                boxShadow: selectedPackaging === pkg.id 
                  ? `0 4px 30px ${pkg.gradient.split('-')[1] === 'blue' ? 'rgba(59,130,246,0.3)' : 'rgba(168,85,247,0.3)'}` 
                  : '0 4px 20px rgba(0, 0, 0, 0.08)' 
              }}
              onClick={() => setSelectedPackaging(pkg.id)}
            >
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${pkg.gradient} opacity-10 rounded-full blur-2xl`} />
            <div className="flex items-start justify-between mb-3 relative z-10">
              <div>
                <h4 className={`mb-1 ${selectedPackaging === pkg.id ? `bg-gradient-to-r ${pkg.gradient} bg-clip-text text-transparent` : ''}`}>{pkg.name}</h4>
                <p className="text-xs text-muted-foreground">{pkg.fullName}</p>
              </div>
              {selectedPackaging === pkg.id && (
                <div className={`w-6 h-6 bg-gradient-to-br ${pkg.gradient} rounded-full flex items-center justify-center shadow-lg animate-pulse`}>
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
            
            <div className="space-y-2 mb-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">OTR</span>
                <span className="text-xs">{pkg.otr}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">MVTR</span>
                <span className="text-xs">{pkg.mvtr}</span>
              </div>
            </div>

            <div className={`text-center py-2 rounded-lg bg-gradient-to-r ${pkg.gradient} text-white shadow-lg relative z-10`}>
              <div className="text-sm">Shelf-Life Boost</div>
              <div className="text-lg">{pkg.shelfLife}</div>
            </div>
          </Card>
          </motion.div>
        ))}
      </div>

      {/* Comparison Chart */}
      <Card className="p-6 mb-6 shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
        <h3 className="mb-4">Packaging Type vs Shelf-Life Extension</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={comparisonData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E3F2FD" />
            <XAxis dataKey="name" />
            <YAxis label={{ value: 'Shelf-Life Boost (%)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Bar dataKey="shelfLife" fill="#1D9BF0" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Simulation Details */}
      {selectedPackaging && (
        <Card className="p-6 shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
          <div className="flex items-center justify-between mb-6">
            <h3>Simulation Results - {packagingOptions.find(p => p.id === selectedPackaging)?.fullName}</h3>
            <Button className="bg-primary hover:bg-primary/90 text-white">
              Simulate Packaging Effect
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-secondary/50 rounded-lg border border-border">
              <div className="text-sm text-muted-foreground mb-2">Oxygen Transmission Rate</div>
              <div className="text-xl text-foreground">
                {packagingOptions.find(p => p.id === selectedPackaging)?.otr}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Lower OTR = Better oxygen barrier
              </p>
            </div>

            <div className="p-4 bg-secondary/50 rounded-lg border border-border">
              <div className="text-sm text-muted-foreground mb-2">Moisture Vapor Transmission</div>
              <div className="text-xl text-foreground">
                {packagingOptions.find(p => p.id === selectedPackaging)?.mvtr}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Lower MVTR = Better moisture barrier
              </p>
            </div>

            <div className="p-4 bg-secondary/50 rounded-lg border border-border">
              <div className="text-sm text-muted-foreground mb-2">Expected Shelf-Life Extension</div>
              <div className="text-3xl text-primary">
                {packagingOptions.find(p => p.id === selectedPackaging)?.shelfLife}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Compared to standard packaging
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-chart-2/10 border border-chart-2/30 rounded-lg">
            <h4 className="mb-2 text-chart-2">Recommendation</h4>
            <p className="text-sm text-muted-foreground">
              Based on your food sample (Fresh Milk), {packagingOptions.find(p => p.id === selectedPackaging)?.fullName} packaging 
              can extend shelf life significantly while maintaining quality. This packaging provides excellent barrier properties 
              against oxygen and moisture.
            </p>
          </div>
        </Card>
      )}

      {!selectedPackaging && (
        <Card className="p-12 text-center shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
          <p className="text-muted-foreground">
            Select a packaging type above to view detailed simulation results
          </p>
        </Card>
      )}
    </div>
  );
}
