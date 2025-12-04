import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import { Settings2, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export function SettingsPage() {
  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <motion.div 
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="bg-gradient-to-r from-gray-700 via-slate-600 to-gray-800 bg-clip-text text-transparent flex items-center gap-2">
          <Settings2 className="w-8 h-8 text-slate-600" />
          Settings
        </h1>
        <p className="text-muted-foreground mt-2 flex items-center gap-2">
          Configure your AI prediction system
          <Sparkles className="w-4 h-4 text-slate-500" />
        </p>
      </motion.div>

      {/* General Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-6 mb-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-slate-200" 
          style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
          <h3 className="mb-6 flex items-center gap-2">
            <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse" />
            General Settings
          </h3>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Temperature Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Receive notifications for temperature spikes
              </p>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Auto-run Predictions</Label>
              <p className="text-sm text-muted-foreground">
                Automatically analyze new samples
              </p>
            </div>
            <Switch defaultChecked />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Email Reports</Label>
              <p className="text-sm text-muted-foreground">
                Send daily summary reports via email
              </p>
            </div>
            <Switch />
          </div>
        </div>
      </Card>
      </motion.div>

      {/* Threshold Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-6 mb-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-slate-200" 
          style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
          <h3 className="mb-6 flex items-center gap-2">
            <span className="w-2 h-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full animate-pulse" />
            Alert Thresholds
          </h3>
        
        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Maximum Temperature (°C)</Label>
            <Input type="number" defaultValue="8" className="bg-input-background" />
            <p className="text-xs text-muted-foreground">
              Alert when temperature exceeds this value
            </p>
          </div>

          <div className="space-y-2">
            <Label>Critical Spoilage Probability (%)</Label>
            <Input type="number" defaultValue="70" className="bg-input-background" />
            <p className="text-xs text-muted-foreground">
              Flag samples above this probability as high risk
            </p>
          </div>

          <div className="space-y-2">
            <Label>Minimum Shelf Life Alert (hours)</Label>
            <Input type="number" defaultValue="12" className="bg-input-background" />
            <p className="text-xs text-muted-foreground">
              Alert when remaining shelf life drops below this value
            </p>
          </div>
        </div>
      </Card>
      </motion.div>

      {/* Model Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="p-6 mb-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-slate-200" 
          style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
          <h3 className="mb-6 flex items-center gap-2">
            <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse" />
            Model Configuration
          </h3>
        
        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Prediction Model</Label>
            <div className="text-sm text-muted-foreground">
              Gompertz Growth Model (v2.3)
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label>Model Accuracy</Label>
            <div className="text-sm text-muted-foreground">
              94.3% (Validated on 10,000+ samples)
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label>Last Training Date</Label>
            <div className="text-sm text-muted-foreground">
              November 15, 2024
            </div>
          </div>
        </div>

        <div className="mt-6">
          <Button variant="outline">
            Retrain Model with New Data
          </Button>
        </div>
      </Card>
      </motion.div>

      {/* Save Button */}
      <motion.div 
        className="flex gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
          Save Changes
        </Button>
        <Button variant="outline" className="hover:bg-gradient-to-r hover:from-gray-500/10 hover:to-slate-500/10 hover:border-slate-500">
          Reset to Defaults
        </Button>
      </motion.div>
    </div>
  );
}
