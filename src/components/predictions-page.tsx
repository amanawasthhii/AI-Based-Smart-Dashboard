import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Sparkles, Thermometer, Droplets, Clock, FlaskConical, Package, Apple, Beef, Milk as MilkIcon, Fish, Pizza, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner@2.0.3";
import { useState, useEffect } from "react";
import { predictSpoilage, checkBackendConnection, API_BASE_URL } from "../services/api";
import { BackendConnectionAlert } from "./backend-connection-alert";
import { BackendStartupGuide } from "./backend-startup-guide";

interface PredictionsPageProps {
  onNavigate?: (page: string) => void;
  onPredictionComplete?: (data: any) => void;
}

export function PredictionsPage({ onNavigate, onPredictionComplete }: PredictionsPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [backendConnected, setBackendConnected] = useState<boolean | null>(null);
  const [formData, setFormData] = useState({
    food_category: "dairy",
    item_name: "Fresh Milk",
    storage_temp: 4,
    storage_humidity: 65,
    packaging_type: "sealed",
    days_stored: 2,
    initial_quality: 100,
    ph_level: 6.8,
    moisture_content: 87,
    oxygen_level: 21
  });

  useEffect(() => {
    const checkConnection = async () => {
      const connected = await checkBackendConnection();
      setBackendConnected(connected);
      if (!connected) {
        setShowDiagnostic(true);
      }
    };
    checkConnection();
  }, []);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    toast.info("AI Analysis Started!", {
      description: "Connecting to Python backend...",
      duration: 2000,
    });

    try {
      // Call the real Python backend API
      const response = await predictSpoilage(formData);

      if (response.success && response.data) {
        setIsLoading(false);
        
        toast.success("Analysis Complete! ✅", {
          description: `Prediction ID: ${response.data.prediction_id || 'N/A'}`,
          duration: 2000,
        });

        // Store results for the results page
        if (onPredictionComplete) {
          onPredictionComplete(response.data);
        }
        
        // Navigate to results page after a short delay
        setTimeout(() => {
          if (onNavigate) {
            onNavigate('results');
          }
        }, 500);
      } else {
        throw new Error(response.error || "Prediction failed");
      }
    } catch (error) {
      setIsLoading(false);
      console.error("Prediction error:", error);
      
      toast.error("Backend Connection Failed", {
        description: `Using demo mode. Please ensure Python backend is running on ${API_BASE_URL.replace(/\/api\/?$/, '')}`,
        duration: 5000,
      });

      // Fallback to demo mode - create mock results
      const mockResults = {
        prediction_id: "DEMO-" + Date.now(),
        spoilage_score: 32,
        shelf_life_hours: 48,
        quality_grade: "A",
        risk_level: "low",
        timestamp: new Date().toISOString(),
        input_data: formData,
        recommendations: [
          `Backend not connected - using demo mode (expected ${API_BASE_URL.replace(/\/api\/?$/, '')})`,
          "Start Python backend: python run.py",
          `Check backend status at: ${API_BASE_URL}/health`
        ]
      };

      if (onPredictionComplete) {
        onPredictionComplete(mockResults);
      }

      setTimeout(() => {
        if (onNavigate) {
          onNavigate('results');
        }
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen p-6 md:p-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-blue-400/20 via-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-tr from-emerald-400/20 via-cyan-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary/5 to-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <motion.div 
          className="mb-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-8 h-8 text-accent" />
            </motion.div>
            <h1 className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent text-4xl md:text-5xl">
              AI Food Analysis
            </h1>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-8 h-8 text-primary" />
            </motion.div>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Enter food sample details and let our advanced AI predict spoilage and shelf life with scientific precision
          </p>
        </motion.div>

        {/* Backend Connection Alert */}
        <BackendConnectionAlert />

        {/* Backend Diagnostic Tool - Shows when backend is offline */}
        {showDiagnostic && backendConnected === false && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <BackendStartupGuide />
          </motion.div>
        )}

        {/* Quick Category Selection */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card className="p-6 shadow-2xl border-2 border-primary/20 bg-gradient-to-br from-white to-blue-50/30">
            <h3 className="mb-4 flex items-center gap-2 text-xl">
              <Package className="w-5 h-5 text-primary" />
              Quick Category Selection
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { name: "Dairy", icon: MilkIcon, color: "from-blue-500 to-cyan-600", value: "dairy" },
                { name: "Meat", icon: Beef, color: "from-red-500 to-rose-600", value: "meat" },
                { name: "Fruits", icon: Apple, color: "from-green-500 to-emerald-600", value: "fruits" },
                { name: "Seafood", icon: Fish, color: "from-cyan-500 to-blue-600", value: "seafood" },
                { name: "Prepared", icon: Pizza, color: "from-orange-500 to-amber-600", value: "prepared" },
              ].map((category) => {
                const Icon = category.icon;
                return (
                  <Button
                    key={category.value}
                    variant={formData.food_category === category.value ? "default" : "outline"}
                    className={`h-24 flex flex-col gap-2 transition-all duration-300 ${
                      formData.food_category === category.value 
                        ? `bg-gradient-to-br ${category.color} text-white shadow-lg scale-105` 
                        : "hover:scale-105"
                    }`}
                    onClick={() => handleInputChange("food_category", category.value)}
                  >
                    <Icon className="w-8 h-8" />
                    <span>{category.name}</span>
                  </Button>
                );
              })}
            </div>
          </Card>
        </motion.div>

        {/* Main Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <form onSubmit={handleSubmit}>
            <Card className="p-8 shadow-2xl border-2 border-accent/20 bg-gradient-to-br from-white to-purple-50/20">
              <h2 className="text-2xl mb-6 flex items-center gap-2">
                <FlaskConical className="w-6 h-6 text-accent" />
                Sample Analysis Parameters
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Item Name */}
                <div className="space-y-2">
                  <Label htmlFor="item_name" className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-primary" />
                    Item Name
                  </Label>
                  <Input
                    id="item_name"
                    value={formData.item_name}
                    onChange={(e) => handleInputChange("item_name", e.target.value)}
                    placeholder="e.g., Fresh Milk"
                    className="border-2 focus:border-primary"
                    required
                  />
                </div>

                {/* Storage Temperature */}
                <div className="space-y-2">
                  <Label htmlFor="storage_temp" className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-red-500" />
                    Storage Temperature (°C)
                  </Label>
                  <Input
                    id="storage_temp"
                    type="number"
                    step="0.1"
                    value={formData.storage_temp}
                    onChange={(e) => handleInputChange("storage_temp", parseFloat(e.target.value))}
                    className="border-2 focus:border-red-500"
                    required
                  />
                </div>

                {/* Storage Humidity */}
                <div className="space-y-2">
                  <Label htmlFor="storage_humidity" className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-500" />
                    Storage Humidity (%)
                  </Label>
                  <Input
                    id="storage_humidity"
                    type="number"
                    value={formData.storage_humidity}
                    onChange={(e) => handleInputChange("storage_humidity", parseInt(e.target.value))}
                    className="border-2 focus:border-blue-500"
                    required
                  />
                </div>

                {/* Packaging Type */}
                <div className="space-y-2">
                  <Label htmlFor="packaging_type" className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-green-500" />
                    Packaging Type
                  </Label>
                  <Select value={formData.packaging_type} onValueChange={(value) => handleInputChange("packaging_type", value)}>
                    <SelectTrigger className="border-2 focus:border-green-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sealed">Sealed</SelectItem>
                      <SelectItem value="vacuum">Vacuum Packed</SelectItem>
                      <SelectItem value="modified_atmosphere">Modified Atmosphere</SelectItem>
                      <SelectItem value="open">Open/Exposed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Days Stored */}
                <div className="space-y-2">
                  <Label htmlFor="days_stored" className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-purple-500" />
                    Days Stored
                  </Label>
                  <Input
                    id="days_stored"
                    type="number"
                    value={formData.days_stored}
                    onChange={(e) => handleInputChange("days_stored", parseInt(e.target.value))}
                    className="border-2 focus:border-purple-500"
                    required
                  />
                </div>

                {/* Initial Quality */}
                <div className="space-y-2">
                  <Label htmlFor="initial_quality" className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-yellow-500" />
                    Initial Quality (%)
                  </Label>
                  <Input
                    id="initial_quality"
                    type="number"
                    value={formData.initial_quality}
                    onChange={(e) => handleInputChange("initial_quality", parseInt(e.target.value))}
                    className="border-2 focus:border-yellow-500"
                    required
                  />
                </div>

                {/* pH Level */}
                <div className="space-y-2">
                  <Label htmlFor="ph_level" className="flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-pink-500" />
                    pH Level
                  </Label>
                  <Input
                    id="ph_level"
                    type="number"
                    step="0.1"
                    value={formData.ph_level}
                    onChange={(e) => handleInputChange("ph_level", parseFloat(e.target.value))}
                    className="border-2 focus:border-pink-500"
                    required
                  />
                </div>

                {/* Moisture Content */}
                <div className="space-y-2">
                  <Label htmlFor="moisture_content" className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-cyan-500" />
                    Moisture Content (%)
                  </Label>
                  <Input
                    id="moisture_content"
                    type="number"
                    value={formData.moisture_content}
                    onChange={(e) => handleInputChange("moisture_content", parseInt(e.target.value))}
                    className="border-2 focus:border-cyan-500"
                    required
                  />
                </div>

                {/* Oxygen Level */}
                <div className="space-y-2">
                  <Label htmlFor="oxygen_level" className="flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-indigo-500" />
                    Oxygen Level (%)
                  </Label>
                  <Input
                    id="oxygen_level"
                    type="number"
                    value={formData.oxygen_level}
                    onChange={(e) => handleInputChange("oxygen_level", parseInt(e.target.value))}
                    className="border-2 focus:border-indigo-500"
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-8 flex justify-center">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full md:w-auto px-12 py-6 text-lg bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Analyzing with AI...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Run AI Prediction
                    </>
                  )}
                </Button>
              </div>

              {/* Backend Status Indicator */}
              <div className="mt-6 text-center text-sm text-muted-foreground">
                <p>🔗 Connecting to Python Flask Backend at {API_BASE_URL.replace(/\/api\/?$/, '')}</p>
                <p className="mt-1">Make sure backend is running: <code className="bg-slate-100 px-2 py-1 rounded">python run.py</code></p>
              </div>
            </Card>
          </form>
        </motion.div>
      </div>
    </div>
  );
}