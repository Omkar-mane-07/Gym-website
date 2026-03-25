import React from 'react';
import { Link } from 'react-router-dom';

function Boxing() {
  return (
    <div className="bg-white min-h-screen">
      {/* Dynamic Header */}
      <div className="relative h-[55vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com" 
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-50" 
          alt="Boxing Ring" 
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-7xl md:text-9xl font-black text-white italic uppercase tracking-tighter leading-none">
            Boxing <span className="text-red-600 underline decoration-white">Area</span>
          </h1>
          <p className="text-white font-bold uppercase tracking-[0.4em] mt-6 text-sm md:text-base">
            Elite Combat Performance
          </p>
        </div>
      </div>

      {/* Main Feature Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
          <div>
            <h2 className="text-sm font-black text-red-600 uppercase tracking-[0.3em] mb-4">The Fight Zone</h2>
            <h3 className="text-5xl font-black text-slate-900 uppercase italic mb-8 leading-tight">
              Train Like A <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500">Professional</span>
            </h3>
            <p className="text-slate-600 text-lg leading-relaxed mb-10 font-medium border-l-4 border-red-600 pl-6">
              Enter our dedicated combat zone featuring a full-sized competition ring, professional-grade heavy bags, and high-speed reflex tools. Whether you're here for cardio or to master the sweet science, our facility is built for impact.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/join" className="bg-red-600 text-white px-12 py-5 font-black uppercase tracking-widest text-center hover:bg-slate-900 transition-all duration-300">
                Book a Session
              </Link>
              <Link to="/" className="bg-white border-2 border-slate-900 text-slate-900 px-12 py-5 font-black uppercase tracking-widest text-center hover:bg-slate-900 hover:text-white transition-all duration-300">
                Home Page
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-8 bg-gray-50 border border-gray-100 hover:border-red-600 transition-colors">
              <p className="text-4xl mb-4">🥊</p>
              <p className="text-slate-900 font-black uppercase italic mb-2">Heavy Bags</p>
              <p className="text-slate-500 text-sm">20+ high-density bags for power and endurance training.</p>
            </div>
            <div className="p-8 bg-gray-50 border border-gray-100 hover:border-red-600 transition-colors">
              <p className="text-4xl mb-4">👟</p>
              <p className="text-slate-900 font-black uppercase italic mb-2">Pro Ring</p>
              <p className="text-slate-500 text-sm">Full-sized competition canvas for sparring and drills.</p>
            </div>
            <div className="p-8 bg-gray-50 border border-gray-100 hover:border-red-600 transition-colors">
              <p className="text-4xl mb-4">⏱️</p>
              <p className="text-slate-900 font-black uppercase italic mb-2">Speed Bags</p>
              <p className="text-slate-500 text-sm">Precision reflex bags to sharpen hand-eye coordination.</p>
            </div>
            <div className="p-8 bg-gray-50 border border-gray-100 hover:border-red-600 transition-colors">
              <p className="text-4xl mb-4">🔥</p>
              <p className="text-slate-900 font-black uppercase italic mb-2">HIIT Combat</p>
              <p className="text-slate-500 text-sm">Daily boxing-based high intensity interval training.</p>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="bg-slate-900 text-white p-12 text-center rounded-sm">
          <h4 className="text-2xl font-black uppercase italic italic mb-4 tracking-tighter">
            "The only way to finish is to start."
          </h4>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
            Weekly Sparring Sessions • Pro Coaching • Beginner Friendly
          </p>
        </div>
      </section>
    </div>
  );
}

export default Boxing;
