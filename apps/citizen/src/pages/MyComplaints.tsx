import React from 'react';
import { motion } from 'framer-motion';
import { Clock, CheckCircle2, MoreVertical, MessageSquare, MapPin } from 'lucide-react';

const MyComplaints: React.FC = () => {
  const complaints = [
    { id: 1, title: 'Garbage Dump', area: 'Indiranagar', status: 'In Progress', date: 'Oct 12', type: 'garbage' },
    { id: 2, title: 'Broken Streetlight', area: 'Koramangala', status: 'Resolved', date: 'Oct 10', type: 'streetlight' },
    { id: 3, title: 'Deep Pothole', area: 'Whitefield', status: 'Pending', date: 'Oct 08', type: 'pothole' },
  ];

  return (
    <div className="py-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">My Reports</h2>
        <span className="bg-primary/10 text-primary text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest">
          {complaints.length} TOTAL
        </span>
      </div>

      <div className="grid gap-4">
        {complaints.map((item, idx) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-5 group"
          >
            <div className="flex justify-between items-start">
              <div className="flex gap-4">
                <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <MapPin size={24} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-800 text-lg leading-tight">{item.title}</h3>
                  <p className="text-slate-500 text-sm font-medium">{item.area}</p>
                </div>
              </div>
              <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                 <MoreVertical size={20} />
              </button>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <StatusBadge status={item.status} />
                <span className="text-[10px] font-black text-slate-300 uppercase">{item.date}</span>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-1.5 text-slate-400 hover:text-primary transition-colors">
                   <MessageSquare size={16} />
                   <span className="text-xs font-black">2</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: string }) => {
  const styles: any = {
    'In Progress': 'bg-blue-100 text-blue-600 border-blue-200',
    'Resolved': 'bg-secondary/10 text-secondary border-secondary/20',
    'Pending': 'bg-accent/10 text-accent border-accent/20',
  };

  const icons: any = {
    'In Progress': <Clock size={12} />,
    'Resolved': <CheckCircle2 size={12} />,
    'Pending': <Clock size={12} />,
  };

  return (
    <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest ${styles[status]}`}>
      {icons[status]}
      {status}
    </span>
  );
};

export default MyComplaints;
