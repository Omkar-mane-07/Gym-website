import React from 'react';
import { Link } from 'react-router-dom';

function ProCardio() {
  return (
    <div className="bg-white min-h-screen">
      {/* Top Banner Section */}
      <div className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com" 
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-75" 
          alt="Cardio Equipment" 
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter">
            Pro <span className="text-red-600">Cardio</span>
          </h1>
          <div className="h-1.5 w-32 bg-red-600 mx-auto mt-4"></div>
        </div>
      </div>

      {/* Main Content Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-sm font-bold text-red-600 uppercase tracking-[0.3em] mb-4">Elite Endurance</h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900 uppercase italic mb-8 tracking-tight leading-none">
            Boost Your <br /> <span className="underline decoration-red-600">Stamina</span>
          </h3>
          <p className="text-slate-600 text-lg leading-relaxed mb-10 font-medium">
            Elevate your heart rate with our suite of high-performance machines. From self-powered curved runners to commercial-grade HIIT trainers, we provide the tech to maximize your calorie burn and improve lung capacity.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            <div className="p-6 bg-gray-50 border-l-4 border-slate-900">
              <p className="text-red-600 font-black uppercase text-xs tracking-widest mb-1">Equipment</p>
              <p className="text-slate-900 font-bold">Curved Treadmills</p>
            </div>
            <div className="p-6 bg-gray-50 border-l-4 border-slate-900">
              <p className="text-red-600 font-black uppercase text-xs tracking-widest mb-1">HIIT Tools</p>
              <p className="text-slate-900 font-bold">Assault AirBikes</p>
            </div>
            <div className="p-6 bg-gray-50 border-l-4 border-slate-900">
              <p className="text-red-600 font-black uppercase text-xs tracking-widest mb-1">Tracking</p>
              <p className="text-slate-900 font-bold">Smart AI Metrics</p>
            </div>
            <div className="p-6 bg-gray-50 border-l-4 border-slate-900">
              <p className="text-red-600 font-black uppercase text-xs tracking-widest mb-1">Recovery</p>
              <p className="text-slate-900 font-bold">Oxygenated Zones</p>
            </div>
          </div>
        </div>

        {/* Right Side Image/Card */}
        <div className="bg-slate-900 p-12 rounded-3xl text-center shadow-2xl">
          <h4 className="text-3xl font-black text-white uppercase italic mb-6">Unlimited Cardio Access</h4>
          <p className="text-slate-400 mb-10 leading-relaxed font-medium">
            Join our Performance Plan today and get 24/7 access to our elite cardio theater and heart-rate monitored classes.
          </p>
          <Link to="/join" className="block w-full bg-red-600 hover:bg-white hover:text-slate-900 text-white py-5 font-black uppercase tracking-widest transition-all duration-300">
            Secure Your Spot
          </Link>
          <Link to="/" className="inline-block mt-8 text-xs font-bold text-slate-500 hover:text-white uppercase tracking-widest transition">
            ← Back to Features
          </Link>
        </div>
      </section>
    </div>
  );
}

export default ProCardio;
