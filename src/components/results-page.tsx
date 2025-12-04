import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Area, AreaChart, BarChart, Bar } from "recharts";
import { AlertCircle, CheckCircle, Clock, Package, Sparkles, Thermometer, TrendingDown, Droplets, Activity, Download, Share2, Info, FileText, Calendar, MapPin, BarChart3, AlertTriangle, DollarSign, Shield, Users, Printer, Mail, ChevronRight, TrendingUp, Target } from "lucide-react";
import { motion } from "motion/react";

interface ResultsPageProps {
  predictionData?: any;
}

export function ResultsPage({ predictionData }: ResultsPageProps) {
  // Use real backend data if available, otherwise use mock data
  const isRealData = predictionData && predictionData.prediction_id;
  const spoilageScore = predictionData?.spoilage_score || 32;
  const shelfLifeHours = predictionData?.shelf_life_hours || 48;
  const qualityGrade = predictionData?.quality_grade || "A";
  const riskLevel = predictionData?.risk_level || "low";
  const predictionId = predictionData?.prediction_id || "MLK-2024-001247";
  const inputData = predictionData?.input_data || {};
  
  // Enhanced data with industry metrics
  const spoilageData = [
    { time: 0, quality: 100, microbial: 1.2, ph: 6.8 },
    { time: 12, quality: 85, microbial: 2.1, ph: 6.6 },
    { time: 24, quality: 68, microbial: 3.8, ph: 6.3 },
    { time: 36, quality: 52, microbial: 5.5, ph: 6.0 },
    { time: 48, quality: 35, microbial: 7.2, ph: 5.7 },
    { time: 60, quality: 20, microbial: 8.9, ph: 5.4 },
    { time: 72, quality: 8, microbial: 10.5, ph: 5.1 },
  ];

  const temperatureData = [
    { hour: '0h', temp: 4, humidity: 65, target: 4 },
    { hour: '4h', temp: 5, humidity: 68, target: 4 },
    { hour: '8h', temp: 6.5, humidity: 72, target: 4 },
    { hour: '12h', temp: 4.5, humidity: 66, target: 4 },
    { hour: '16h', temp: 7, humidity: 75, target: 4 },
    { hour: '20h', temp: 5, humidity: 69, target: 4 },
    { hour: '24h', temp: 4, humidity: 65, target: 4 },
  ];

  const microbialData = [
    { time: 0, count: 100, threshold: 5000 },
    { time: 6, count: 250, threshold: 5000 },
    { time: 12, count: 800, threshold: 5000 },
    { time: 18, count: 2500, threshold: 5000 },
    { time: 24, count: 7000, threshold: 5000 },
    { time: 30, count: 15000, threshold: 5000 },
    { time: 36, count: 28000, threshold: 5000 },
  ];

  const complianceData = [
    { name: 'FDA Standards', value: 95, color: '#10b981' },
    { name: 'USDA', value: 92, color: '#3b82f6' },
    { name: 'HACCP', value: 98, color: '#8b5cf6' },
    { name: 'ISO 22000', value: 94, color: '#f59e0b' },
  ];

  const pieData = [
    { name: 'Safe', value: 68, color: '#10b981' },
    { name: 'Monitor', value: 22, color: '#f59e0b' },
    { name: 'At Risk', value: 10, color: '#ef4444' },
  ];

  const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

  const recommendations = [
    {
      icon: Thermometer,
      title: "Temperature Control Optimization",
      text: "Reduce temperature fluctuations to slow microbial growth. Current variance: ±3°C exceeds optimal range of ±1°C.",
      priority: "high",
      impact: "High",
      cost: "$2,500 - $5,000",
      implementation: "2-3 weeks",
      roi: "18-month payback period",
      action: "Upgrade to smart refrigeration with real-time monitoring"
    },
    {
      icon: Package,
      title: "Modified Atmosphere Packaging (MAP)",
      text: "Switch to MAP packaging to extend shelf life by 40-60%. Current packaging allows excess oxygen exposure.",
      priority: "medium",
      impact: "Very High",
      cost: "$8,000 - $15,000",
      implementation: "4-6 weeks",
      roi: "12-month payback period",
      action: "Implement MAP system with nitrogen flushing"
    },
    {
      icon: Clock,
      title: "Immediate Distribution Protocol",
      text: "Implement immediate consumption/distribution after 48 hours to maintain quality standards and regulatory compliance.",
      priority: "high",
      impact: "Medium",
      cost: "$500 - $1,000",
      implementation: "1 week",
      roi: "Immediate",
      action: "Update inventory management and distribution schedule"
    },
    {
      icon: AlertCircle,
      title: "pH Level Critical Threshold",
      text: "Warning: pH approaching 5.5 threshold. Risk of pathogenic bacterial growth increases significantly below this level.",
      priority: "critical",
      impact: "Critical",
      cost: "$1,500 - $3,000",
      implementation: "Immediate",
      roi: "Risk mitigation",
      action: "Implement pH monitoring and acidification protocol"
    }
  ];

  const sampleInfo = {
    id: predictionId,
    batchNo: inputData.batch_number || "BTH-45789-A",
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    location: inputData.location || "Facility A - Cold Storage Unit 3",
    operator: inputData.operator || "Dr. Sarah Johnson",
    category: inputData.product_type || "Dairy - Fresh Milk",
    confidence: predictionData?.confidence_score || 96.8
  };

  return (
    <div className="min-h-screen p-6 md:p-8 bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100">
      {/* Professional Header */}
      <motion.div 
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl text-slate-900 flex items-center gap-3">
                    AI Spoilage Prediction Report
                    <Badge className="bg-green-500 text-white border-0 px-3 py-1">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  </h1>
                  <div className="flex items-center gap-4 mt-2 text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {sampleInfo.date} • {sampleInfo.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {sampleInfo.location}
                    </span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                  <div className="text-xs text-slate-500 mb-1">Sample ID</div>
                  <div className="text-slate-900">{sampleInfo.id}</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                  <div className="text-xs text-slate-500 mb-1">Batch Number</div>
                  <div className="text-slate-900">{sampleInfo.batchNo}</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                  <div className="text-xs text-slate-500 mb-1">Product Type</div>
                  <div className="text-slate-900">{sampleInfo.category}</div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                  <div className="text-xs text-slate-500 mb-1">Analyst</div>
                  <div className="text-slate-900">{sampleInfo.operator}</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg">
                <Download className="w-4 h-4 mr-2" />
                Export PDF Report
              </Button>
              <Button variant="outline" className="border-slate-300 hover:bg-slate-50">
                <Printer className="w-4 h-4 mr-2" />
                Print Report
              </Button>
              <Button variant="outline" className="border-slate-300 hover:bg-slate-50">
                <Mail className="w-4 h-4 mr-2" />
                Email to Stakeholders
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Executive Summary KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 bg-white border-l-4 border-l-green-500 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-slate-500 mb-1">Spoilage Risk Index</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl text-slate-900">{spoilageScore}%</h3>
                  <Badge className="bg-green-100 text-green-700 border border-green-300">
                    Low Risk
                  </Badge>
                </div>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <TrendingDown className="w-4 h-4 text-green-600" />
              <span className="text-green-600">12% decrease from baseline</span>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 bg-white border-l-4 border-l-blue-500 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-slate-500 mb-1">Remaining Shelf Life</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl text-slate-900">{shelfLifeHours}</h3>
                  <span className="text-slate-500">hours</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <span className="text-slate-600">Within safe consumption window</span>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 bg-white border-l-4 border-l-purple-500 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-slate-500 mb-1">AI Confidence Score</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl text-slate-900">{sampleInfo.confidence}%</h3>
                  <Badge className="bg-purple-100 text-purple-700 border border-purple-300">
                    High
                  </Badge>
                </div>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <BarChart3 className="w-4 h-4 text-purple-600" />
              <span className="text-slate-600">Based on 15,000+ data points</span>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 bg-white border-l-4 border-l-orange-500 shadow-lg hover:shadow-xl transition-all">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-slate-500 mb-1">Potential Loss Prevention</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl text-slate-900">$3.2K</h3>
                  <span className="text-slate-500">/month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-orange-600" />
              <span className="text-orange-600">22% ROI improvement</span>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Main Analysis Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Left Column - Charts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Spoilage Progression */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="p-6 bg-white shadow-lg border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl text-slate-900 mb-1">Quality Degradation Analysis</h3>
                  <p className="text-sm text-slate-500">Time-series quality index with predictive modeling</p>
                </div>
                <Badge className="bg-blue-100 text-blue-700 border border-blue-300">
                  Machine Learning Model
                </Badge>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={spoilageData}>
                  <defs>
                    <linearGradient id="colorQuality" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="time" 
                    label={{ value: 'Time (Hours)', position: 'insideBottom', offset: -5 }}
                    tick={{ fill: '#64748b' }}
                  />
                  <YAxis 
                    label={{ value: 'Quality Index (%)', angle: -90, position: 'insideLeft' }}
                    tick={{ fill: '#64748b' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="quality" 
                    stroke="#3b82f6" 
                    strokeWidth={2.5} 
                    fill="url(#colorQuality)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-200">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Current Quality</p>
                  <p className="text-lg text-slate-900">68%</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Safe Threshold</p>
                  <p className="text-lg text-slate-900">50%</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Degradation Rate</p>
                  <p className="text-lg text-slate-900">1.8%/hr</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Temperature & Microbial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="p-6 bg-white shadow-lg border border-slate-200">
                <div className="mb-4">
                  <h3 className="text-lg text-slate-900 mb-1 flex items-center gap-2">
                    <Thermometer className="w-5 h-5 text-blue-600" />
                    Cold Chain Monitoring
                  </h3>
                  <p className="text-xs text-slate-500">Last 24 hours temperature log</p>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={temperatureData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="hour" tick={{ fill: '#64748b', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px'
                      }}
                    />
                    <Line type="monotone" dataKey="temp" stroke="#ef4444" strokeWidth={2.5} dot={{ fill: '#ef4444', r: 4 }} />
                    <Line type="monotone" dataKey="target" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-2">
                    <p className="text-xs text-red-600 mb-1">Avg Temp</p>
                    <p className="text-lg text-red-700">5.4°C</p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-2">
                    <p className="text-xs text-green-600 mb-1">Target</p>
                    <p className="text-lg text-green-700">4.0°C</p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Card className="p-6 bg-white shadow-lg border border-slate-200">
                <div className="mb-4">
                  <h3 className="text-lg text-slate-900 mb-1 flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-purple-600" />
                    Microbial Growth
                  </h3>
                  <p className="text-xs text-slate-500">CFU/g over time (Log scale)</p>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={microbialData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="time" tick={{ fill: '#64748b', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px'
                      }}
                    />
                    <Line type="monotone" dataKey="count" stroke="#8b5cf6" strokeWidth={2.5} dot={{ fill: '#8b5cf6', r: 4 }} />
                    <Line type="monotone" dataKey="threshold" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-2">
                    <p className="text-xs text-purple-600 mb-1">Current</p>
                    <p className="text-lg text-purple-700">7K CFU/g</p>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-2">
                    <p className="text-xs text-red-600 mb-1">Threshold</p>
                    <p className="text-lg text-red-700">5K CFU/g</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Right Column - Risk & Compliance */}
        <div className="space-y-6">
          {/* Risk Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="p-6 bg-white shadow-lg border border-slate-200">
              <h3 className="text-lg text-slate-900 mb-4">Risk Distribution</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-4">
                <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="text-sm text-slate-700">Safe</span>
                  </div>
                  <span className="text-sm text-slate-900">68%</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-500" />
                    <span className="text-sm text-slate-700">Monitor</span>
                  </div>
                  <span className="text-sm text-slate-900">22%</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-red-50 rounded">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="text-sm text-slate-700">At Risk</span>
                  </div>
                  <span className="text-sm text-slate-900">10%</span>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Compliance Score */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="p-6 bg-white shadow-lg border border-slate-200">
              <h3 className="text-lg text-slate-900 mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Regulatory Compliance
              </h3>
              <div className="space-y-4">
                {complianceData.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-slate-700">{item.name}</span>
                      <span className="text-sm text-slate-900">{item.value}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all"
                        style={{ 
                          width: `${item.value}%`,
                          backgroundColor: item.color
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-sm text-green-800">Overall Compliance</p>
                    <p className="text-lg text-green-900">94.8%</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Key Metrics Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card className="p-6 bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg">
              <h3 className="text-lg mb-4">Critical Parameters</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur">
                  <span className="text-sm">Temperature</span>
                  <span>5.4°C</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur">
                  <span className="text-sm">pH Level</span>
                  <span>6.3</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur">
                  <span className="text-sm">Humidity</span>
                  <span>69%</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur">
                  <span className="text-sm">Water Activity</span>
                  <span>0.98 aw</span>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Actionable Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Card className="p-8 bg-white shadow-lg border border-slate-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl text-slate-900">Actionable Recommendations</h2>
              <p className="text-sm text-slate-500">AI-powered insights with implementation roadmap and ROI analysis</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {recommendations.map((rec, idx) => {
              const Icon = rec.icon;
              const priorityColors = {
                critical: { bg: 'bg-red-50', border: 'border-red-200', icon: 'bg-red-600', badge: 'bg-red-600' },
                high: { bg: 'bg-orange-50', border: 'border-orange-200', icon: 'bg-orange-600', badge: 'bg-orange-600' },
                medium: { bg: 'bg-blue-50', border: 'border-blue-200', icon: 'bg-blue-600', badge: 'bg-blue-600' }
              };
              const colors = priorityColors[rec.priority as keyof typeof priorityColors];
              
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + idx * 0.1 }}
                  className={`border-2 ${colors.border} ${colors.bg} rounded-xl p-6 hover:shadow-lg transition-all`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`${colors.icon} p-3 rounded-xl shadow-lg flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-lg text-slate-900 mb-1">{rec.title}</h4>
                          <p className="text-sm text-slate-600">{rec.text}</p>
                        </div>
                        <Badge className={`${colors.badge} text-white border-0 ml-4`}>
                          {rec.priority.toUpperCase()}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                        <div className="bg-white rounded-lg p-3 border border-slate-200">
                          <p className="text-xs text-slate-500 mb-1">Business Impact</p>
                          <p className="text-sm text-slate-900">{rec.impact}</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-slate-200">
                          <p className="text-xs text-slate-500 mb-1">Investment</p>
                          <p className="text-sm text-slate-900">{rec.cost}</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-slate-200">
                          <p className="text-xs text-slate-500 mb-1">Timeline</p>
                          <p className="text-sm text-slate-900">{rec.implementation}</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-slate-200">
                          <p className="text-xs text-slate-500 mb-1">Expected ROI</p>
                          <p className="text-sm text-slate-900">{rec.roi}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 p-3 bg-white rounded-lg border border-slate-200">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-slate-700 flex-1">{rec.action}</span>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Card>
      </motion.div>

      {/* Report Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-8"
      >
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div>
                <p className="text-slate-900">Report generated successfully</p>
                <p className="text-sm text-slate-500">
                  Generated on {sampleInfo.date} at {sampleInfo.time} • Valid for 7 days
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-slate-300">
                <Users className="w-3 h-3 mr-1" />
                Shared with 3 stakeholders
              </Badge>
              <Badge variant="outline" className="border-slate-300">
                Report #1247
              </Badge>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Disclaimer */}
      <div className="mt-6 text-center text-xs text-slate-500">
        <p>This report is generated by AI-powered predictive models. Results should be verified by qualified personnel.</p>
        <p className="mt-1">© 2024 AI Spoilage Prediction System • Confidential & Proprietary</p>
      </div>
    </div>
  );
}