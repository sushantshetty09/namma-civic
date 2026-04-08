import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Clock, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="py-6 space-y-8">
      {/* Welcome Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          Hello, <span className="text-primary">Citizen</span>!
        </h2>
        <p className="text-slate-500 font-medium">Your reports make Bengaluru better.</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard 
          icon={<AlertTriangle className="text-accent" size={20} />} 
          label="Pending" 
          value="12" 
          color="bg-accent/10" 
        />
        <StatCard 
          icon={<CheckCircle2 className="text-secondary" size={20} />} 
          label="Resolved" 
          value="48" 
          color="bg-secondary/10" 
        />
      </div>

      {/* Quick Action Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Link to="/report" className="block glass-card p-6 bg-gradient-to-br from-primary to-primary-dark group">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">Report an Issue</h3>
              <p className="text-white/80 text-sm max-w-[200px]">
                Spotted a pothole or garbage? Report it in seconds.
              </p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              <PlusCircle size={28} />
            </div>
          </div>
          <div className="mt-6 flex items-center gap-2 text-white font-bold text-sm">
            <span>START REPORT</span>
            <ArrowRight size={16} />
          </div>
        </Link>
      </motion.div>

      {/* Recent Activity */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800">Recent Activity</h3>
          <Link to="/my-complaints" className="text-primary font-bold text-sm hover:underline">View All</Link>
        </div>
        
        <div className="space-y-4">
          <ActivityItem 
            title="Garbage at Indiranagar" 
            status="In Progress" 
            date="2 hours ago" 
            icon={<Clock size={16} />}
            statusColor="text-blue-500"
          />
          <ActivityItem 
            title="Pothole near MG Road" 
            status="Resolved" 
            date="Yesterday" 
            icon={<CheckCircle2 size={16} />}
            statusColor="text-secondary"
          />
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }: any) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    className="glass-card p-5 space-y-3"
  >
    <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center`}>
      {icon}
    </div>
    <div>
      <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-black text-slate-800">{value}</p>
    </div>
  </motion.div>
);

const ActivityItem = ({ title, status, date, icon, statusColor }: any) => (
  <div className="glass-card p-4 flex items-center gap-4">
    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
      <MapPin size={24} />
    </div>
    <div className="flex-1">
      <h4 className="font-bold text-slate-800 leading-tight">{title}</h4>
      <div className="flex items-center gap-4 mt-1">
        <span className={`text-[10px] font-black uppercase flex items-center gap-1 ${statusColor}`}>
          {icon} {status}
        </span>
        <span className="text-[10px] text-slate-400 font-bold uppercase">{date}</span>
      </div>
    </div>
  </div>
);

import { PlusCircle } from 'lucide-react';

export default Home;
