import React, { useState } from 'react';
import type { ComplaintType, Location } from '../../../shared/types';

interface ComplaintFormState {
  type: ComplaintType;
  description: string;
  image: File | null;
  location: Location | null;
}

export default function App() {
  const [form, setForm] = useState<ComplaintFormState>({
    type: 'garbage',
    description: '',
    image: null,
    location: null,
  });

  const [analyzing, setAnalyzing] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);
  const [locating, setLocating] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setForm({ ...form, image: e.target.files[0] });
      setAnalyzing(true);
      setTimeout(() => setAnalyzing(false), 2000); // Mock AI analysis
    }
  };

  const handleGetLocation = () => {
    setLocating(true);
    // Mock Geolocation delay
    setTimeout(() => {
      setForm({
        ...form,
        location: { latitude: 12.9716, longitude: 77.5946, address: 'Bengaluru, Karnataka' }
      });
      setLocating(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReportSuccess(true);
  };

  if (reportSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6 text-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border border-gray-100">
          <h1 className="text-3xl font-bold text-primary mb-4">Thank You!</h1>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Your complaint has been successfully registered. BBMP officials will investigate the issue shortly.
          </p>
          <button 
            className="w-full bg-primary hover:bg-primaryDark text-white font-bold py-3 px-4 rounded-xl transition duration-200 shadow-lg shadow-primary/30"
            onClick={() => {
              setReportSuccess(false);
              setForm({ type: 'garbage', description: '', image: null, location: null });
            }}
          >
            Report Another Issue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 Max-w-md mx-auto sm:max-w-2xl shadow-2xl relative">
      <header className="bg-gradient-to-br from-primary to-primaryDark text-white p-8 rounded-b-3xl shadow-lg sticky top-0 z-10">
        <h1 className="text-3xl font-extrabold tracking-tight">Namma Civic</h1>
        <p className="text-white/80 font-medium mt-1">Help make Bengaluru cleaner and safer.</p>
      </header>

      <main className="flex-1 p-6 pb-24">
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="w-2 h-6 bg-primary rounded-full mr-3"></span>
            Report an Issue
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Image Upload */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Photo Evidence</label>
              <label 
                htmlFor="image-upload" 
                className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 hover:border-primary transition-colors cursor-pointer overflow-hidden relative"
              >
                {form.image ? (
                  <img 
                    src={URL.createObjectURL(form.image)} 
                    alt="Preview" 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center text-gray-500">
                    <svg className="w-10 h-10 mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    <span className="text-sm font-medium">Tap to take a photo or upload</span>
                  </div>
                )}
                <input 
                  id="image-upload" 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload} 
                  className="hidden" 
                />
              </label>
            </div>

            {/* AI Analysis Mock */}
            {analyzing && (
              <div className="flex items-center gap-3 p-4 bg-primary/10 border border-primary/20 rounded-xl text-primaryDark animate-pulse">
                <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span className="text-sm font-semibold">Gemini AI is analyzing the photo...</span>
              </div>
            )}

            {!analyzing && form.image && (
              <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-xl">
                 <p className="text-sm text-green-800">
                   <strong>AI Detected:</strong> Garbage 
                 </p>
                 <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold uppercase rounded-md">High Priority</span>
              </div>
            )}

            {/* Category Dropdown */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Issue Category</label>
              <select 
                value={form.type} 
                onChange={(e) => setForm({ ...form, type: e.target.value as ComplaintType })}
                className="w-full p-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
              >
                <option value="garbage">Garbage Dump</option>
                <option value="pothole">Pothole</option>
                <option value="sewage">Sewage Overflow</option>
                <option value="water_leak">Water Leakage</option>
                <option value="streetlight">Broken Streetlight</option>
                <option value="open_manhole">Open Manhole</option>
                <option value="encroachment">Footpath Encroachment</option>
              </select>
            </div>

            {/* Description Textarea */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Description</label>
              <textarea 
                placeholder="Give more details about the problem..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
              />
            </div>

            {/* Auto Location Button */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Location</label>
              {form.location ? (
                <div className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 text-sm">
                  <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span>{form.location.address}</span>
                  <button type="button" className="ml-auto text-primary text-xs font-bold hover:underline" onClick={handleGetLocation}>
                    Update
                  </button>
                </div>
              ) : (
                <button 
                  type="button" 
                  onClick={handleGetLocation}
                  disabled={locating}
                  className="w-full flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary/5 font-semibold py-3 px-4 rounded-xl transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {locating ? (
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  )}
                  {locating ? 'Fetching Location...' : 'Auto Detect My Location'}
                </button>
              )}
            </div>

            {/* Submit */}
            <button 
              type="submit" 
              disabled={!form.image || !form.location}
              className="w-full bg-primary hover:bg-primaryDark disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 px-4 rounded-xl transition duration-200 shadow-lg shadow-primary/30 disabled:shadow-none mt-4 text-lg"
            >
              Submit Complaint
            </button>

          </form>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-2xl mx-auto bg-white/90 backdrop-blur-md border-t border-gray-200 flex justify-around p-3 z-20">
        <a href="#" className="flex flex-col items-center text-primary">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
          <span className="text-xs font-semibold mt-1">Report</span>
        </a>
        <a href="#" className="flex flex-col items-center text-gray-400 hover:text-gray-600 transition">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span className="text-xs font-semibold mt-1">History</span>
        </a>
        <a href="#" className="flex flex-col items-center text-gray-400 hover:text-gray-600 transition">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
          <span className="text-xs font-semibold mt-1">Profile</span>
        </a>
      </nav>
    </div>
  );
}
