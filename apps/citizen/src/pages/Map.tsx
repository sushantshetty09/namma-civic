import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Filter, Search, Layers } from 'lucide-react';

const MapView: React.FC = () => {
  return (
    <div className="h-[calc(100vh-180px)] py-6 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Issue Map</h2>
        <div className="flex gap-2">
          <button className="p-2 glass-card rounded-xl text-slate-600">
             <Filter size={20} />
          </button>
          <button className="p-2 glass-card rounded-xl text-slate-600">
             <Layers size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 relative glass-card border-none shadow-2xl overflow-hidden">
        {/* Mock Map Background */}
        <div className="absolute inset-0 bg-slate-100 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/77.5946,12.9716,12,0/600x600?access_token=pk.eyJ1IjoibWFoaTItcm9uIiwiYSI6ImNseGo2bmJnYjIyc2wybHB6bmJnYjIyc2wifQ==')] bg-cover bg-center opacity-50 grayscale"></div>
        
        {/* Mock Map Markers */}
        <Marker top="30%" left="40%" color="bg-primary" />
        <Marker top="55%" left="60%" color="bg-accent" />
        <Marker top="45%" left="30%" color="bg-secondary" />
        <Marker top="70%" left="45%" color="bg-primary" />
        <Marker top="20%" left="65%" color="bg-accent" />

        {/* Search Bar Overlay */}
        <div className="absolute top-4 left-4 right-4 h-12 glass-card flex items-center px-4 gap-3 bg-white/80 border-white/60">
          <Search size={18} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search areas in Bengaluru..." 
            className="bg-transparent border-none focus:ring-0 text-sm font-medium w-full"
          />
        </div>

        {/* Bottom Card Preview */}
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="absolute bottom-4 left-4 right-4 glass-card p-4 flex gap-4 bg-white/90 border-white/60"
        >
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            <MapPin size={24} />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-slate-800">Garbage Hub</h4>
            <p className="text-xs text-slate-500 font-medium">32 reports in this area</p>
            <div className="flex gap-2 mt-2">
               <span className="w-full h-1 bg-primary/20 rounded-full overflow-hidden">
                 <div className="w-2/3 h-full bg-primary"></div>
               </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const Marker = ({ top, left, color }: any) => (
  <motion.div 
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    style={{ top, left }}
    className={`absolute w-6 h-6 ${color} rounded-full border-4 border-white shadow-xl cursor-not-allowed`}
  >
    <div className={`absolute inset-0 ${color} rounded-full animate-ping opacity-25`}></div>
  </motion.div>
);

export default MapView;
