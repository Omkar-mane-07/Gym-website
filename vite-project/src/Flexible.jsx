import React from 'react';
import { Link } from 'react-router-dom';

function Flexibility() {
  return (
    <div className="bg-white min-h-screen">
      {/* Visual Header */}
      <div className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com" 
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-90 opacity-40" 
          alt="Yoga and Mobility" 
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 italic uppercase tracking-tighter">
            Flexi<span className="text-red-600">bility</span>
          </h1>
          <div className="h-1.5 w-32 bg-red-600 mx-auto mt-4"></div>
        </div>
      </div>

      {/* Main Grid Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Side: Info Boxes */}
        <div className="order-2 lg:order-1">
          <div className="bg-gray-50 p-12 rounded-3xl border border-gray-100">
            <h4 className="text-2xl font-black uppercase italic mb-8 text-slate-900 underline decoration-red-600">Recovery Suite</h4>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <span className="text-4xl">🧘‍♂️</span>
                <div>
                  <p className="text-slate-900 font-black uppercase italic text-lg">Heated Yoga Studio</p>
                  <p className="text-slate-500 text-sm">Temperature controlled environment to deepen every stretch.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <span className="text-4xl">🎾</span>
                <div>
                  <p className="text-slate-900 font-black uppercase italic text-lg">Myofascial Release</p>
                  <p className="text-slate-500 text-sm">Full range of foam rollers, lacrosse balls, and trigger point tools.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <span className="text-4xl">🌀</span>
                <div>
                  <p className="text-slate-900 font-black uppercase italic text-lg">Percussion Therapy</p>
                  <p className="text-slate-500 text-sm">Access to premium massage guns for rapid muscle recovery.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Text & CTA */}
        <div className="order-1 lg:order-2">
          <h2 className="text-sm font-bold text-red-600 uppercase tracking-[0.3em] mb-4">Mobility & Motion</h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900 uppercase italic mb-8 leading-none">
            Move Better, <br /> Live <span className="text-red-600">Longer</span>
          </h3>
          <p className="text-slate-600 text-lg leading-relaxed mb-10 font-medium">
            True strength requires range of motion. Our flexibility zone is a dedicated quiet space designed for deep recovery, injury prevention, and mental clarity. Whether it's post-workout mobility or a full yoga session, we provide the silence and the space.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <Link to="/join" className="bg-slate-900 text-white px-10 py-5 font-black uppercase tracking-widest text-center hover:bg-red-600 transition-all duration-300 shadow-xl">
              Join The Studio
            </Link>
            <Link to="/" className="border-2 border-slate-900 text-slate-900 px-10 py-5 font-black uppercase tracking-widest text-center hover:bg-slate-900 hover:text-white transition-all duration-300">
              Back to Home
            </Link>
          </div>
        </div>

      </section>
    </div>
  );
}

export default Flexibility;
