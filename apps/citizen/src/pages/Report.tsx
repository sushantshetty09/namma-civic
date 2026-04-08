import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, MapPin, Send, CheckCircle2, Loader2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Report: React.FC = () => {
  const navigate = useNavigate();
  const [image, setImage] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [locating, setLocating] = useState(false);
  const [location, setLocation] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setAnalyzing(true);
      setTimeout(() => setAnalyzing(false), 2000);
    }
  };

  const handleGetLocation = () => {
    setLocating(true);
    setTimeout(() => {
      setLocation("Indiranagar 100ft Rd, Bengaluru");
      setLocating(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate('/'), 3000);
  };

  return (
    <div className="py-6 space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Report Issue</h2>
        <p className="text-slate-500 font-medium">Capture details to help us fix it faster.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Photo Upload */}
        <div className="space-y-3">
          <label className="text-sm font-black text-slate-400 uppercase tracking-widest pl-1">
            Photo Evidence
          </label>
          <div 
            className={`relative h-64 glass-card flex flex-col items-center justify-center border-2 border-dashed ${
              image ? 'border-primary/50' : 'border-slate-200'
            } transition-all`}
          >
            {image ? (
              <>
                <img 
                  src={URL.createObjectURL(image)} 
                  alt="Preview" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <button 
                  type="button"
                  onClick={() => setImage(null)}
                  className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full backdrop-blur-md hover:bg-black/70 transition-colors"
                >
                  <X size={18} />
                </button>
              </>
            ) : (
              <label htmlFor="image-upload-input" className="w-full h-full flex flex-col items-center justify-center cursor-pointer group">
                <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                  <Camera size={28} />
                </div>
                <p className="mt-4 font-bold text-slate-500">Tap to Capture Photo</p>
                <input id="image-upload-input" type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
          </div>
        </div>

        {/* AI Analysis Overlay */}
        <AnimatePresence>
          {analyzing && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-4 bg-primary/10 border border-primary/20 rounded-2xl flex items-center gap-3 text-primary-dark"
            >
              <Loader2 className="animate-spin" size={20} />
              <span className="text-sm font-bold">Gemini AI is analyzing the issue...</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Details Form */}
        <div className="glass-card p-6 space-y-6">
          <div className="space-y-2">
            <label htmlFor="issue-category" className="text-xs font-black text-slate-400 uppercase tracking-widest">
              Issue Category
            </label>
            <select id="issue-category" className="input-field appearance-none bg-no-repeat bg-[right_1rem_center] bg-[length:1em_1em] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAyNCAyNCIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiPjxwYXRoIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWpvaW50PSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIyIiBkPSJNMTkgOWwtNyA3LTctNyIvPjwvc3ZnPg==')]">
              <option>Garbage Dump</option>
              <option>Pothole</option>
              <option>Water Leakage</option>
              <option>Streetlight Issue</option>
              <option>Footpath Encroachment</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="location-input" className="text-xs font-black text-slate-400 uppercase tracking-widest">
              Location
            </label>
            <div className="relative">
              <input 
                id="location-input"
                type="text" 
                placeholder="Detecting location..." 
                value={location || ''}
                readOnly
                className="input-field pl-12"
              />
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
              <button 
                type="button"
                onClick={handleGetLocation}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-primary font-bold text-xs hover:underline"
              >
                {locating ? 'Searching...' : 'Detect'}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="description-input" className="text-xs font-black text-slate-400 uppercase tracking-widest">
              Description
            </label>
            <textarea 
              id="description-input"
              rows={3} 
              placeholder="Tell us more about the issue..." 
              className="input-field resize-none"
            />
          </div>
        </div>

        {/* Submit */}
        <button 
          type="submit" 
          disabled={!image || submitted}
          className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2 group"
        >
          {submitted ? (
            <>
              <CheckCircle2 size={24} />
              <span>SUBMITTED</span>
            </>
          ) : (
            <>
              <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              <span>SUBMIT REPORT</span>
            </>
          )}
        </button>
      </form>

      {/* Success Modal Overlay */}
      <AnimatePresence>
        {submitted && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full text-center space-y-4 shadow-2xl"
            >
              <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Report Successful!</h3>
              <p className="text-slate-500">
                Thank you for your report. BBMP officials have been notified.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Report;
