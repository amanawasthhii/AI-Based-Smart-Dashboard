import { Button } from "./ui/button";
import { Microscope, Sparkles, Zap } from "lucide-react";
import { motion } from "motion/react";

interface SplashScreenProps {
  onEnter: () => void;
}

export function SplashScreen({ onEnter }: SplashScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 15%, #f093fb 30%, #4facfe 45%, #00f2fe 60%, #43e97b 75%, #38f9d7 90%, #f093fb 100%)',
        backgroundSize: '400% 400%',
        animation: 'gradient 15s ease infinite'
      }}>
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }
      `}</style>

      {/* Animated abstract shapes */}
      <div className="absolute inset-0 opacity-20">
        <motion.div 
          className="absolute top-20 left-20 w-64 h-64 rounded-full border-4 border-white"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute bottom-20 right-20 w-96 h-96 rounded-full border-4 border-white"
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [360, 180, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border-4 border-white"
          animate={{ 
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => {
          const colors = ['bg-white', 'bg-yellow-300', 'bg-pink-300', 'bg-blue-300', 'bg-purple-300', 'bg-green-300'];
          return (
            <motion.div
              key={i}
              className={`absolute w-2 h-2 ${colors[i % colors.length]} rounded-full shadow-lg`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                filter: 'blur(0.5px)',
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 1, 0],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          );
        })}
      </div>

      <motion.div 
        className="relative z-10 text-center px-6 max-w-4xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Logo with pulse effect */}
        <motion.div 
          className="mb-8 flex justify-center relative"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full opacity-50" 
              style={{ animation: 'pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} />
            <div className="w-24 h-24 bg-gradient-to-br from-white via-blue-50 to-purple-50 rounded-full flex items-center justify-center shadow-2xl relative z-10 border-4 border-white/50">
              <Microscope className="w-12 h-12 text-purple-600" />
            </div>
            <motion.div
              className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 via-pink-500 to-orange-500 rounded-full p-2 shadow-lg"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4 text-white" />
            </motion.div>
            <motion.div
              className="absolute -bottom-2 -left-2 bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 rounded-full p-2 shadow-lg"
              animate={{ rotate: -360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Zap className="w-4 h-4 text-white" />
            </motion.div>
          </div>
        </motion.div>

        {/* Title with gradient text */}
        <motion.h1 
          className="text-white mb-4 text-5xl md:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            textShadow: '0 0 30px rgba(255,255,255,0.3), 0 4px 20px rgba(0,0,0,0.2)'
          }}
        >
          AI-Based Smart Spoilage &<br />Shelf-Life Prediction System
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          className="text-white/90 mb-12 text-xl md:text-2xl max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Real-Time Cold Chain Monitoring & Predictive Food Safety Analytics
        </motion.p>

        {/* CTA Button with glow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button
            onClick={onEnter}
            size="lg"
            className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 px-12 py-6 text-lg shadow-2xl relative group overflow-hidden border-2 border-white/50"
            style={{
              boxShadow: '0 0 40px rgba(255,255,255,0.8), 0 10px 40px rgba(168,85,247,0.4), 0 0 80px rgba(236,72,153,0.3)'
            }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <Sparkles className="w-5 h-5 animate-pulse" />
              Enter Dashboard
              <Zap className="w-5 h-5 animate-pulse" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </Button>
        </motion.div>

        {/* Sub-footer */}
        <motion.div 
          className="mt-16 text-white/80 flex items-center justify-center gap-2 flex-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span>Powered by Python</span>
          <span>·</span>
          <span>ML</span>
          <span>·</span>
          <span>SciPy</span>
          <span>·</span>
          <span>Cold Chain Analytics</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
