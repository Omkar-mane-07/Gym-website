import React from 'react';
import { Link } from 'react-router-dom';

function Features() {
  return (
    /* Added relative and overflow-hidden to parent */
    <section className="relative py-24 px-6 overflow-hidden">
      
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/fourth.jpg"
          alt="Gym Background" 
          className="w-full h-full object-cover opacity-20 grayscale" 
        />
        {/* Subtle Gradient to blend with your white theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/10"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-red-600 uppercase tracking-[0.3em] mb-3">Capabilities</h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900 uppercase italic">Pushing <span className="text-red-600">Limits</span> Daily</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <HeavyWeightsCard />
          <ProCardioCard/>  
          <FlexibilityCard/>
          <BoxingCard/> 
        </div>
      </div>
    </section>
  );
}

function HeavyWeightsCard() {
  return (
    <Link to="/features/heavy-weights" className="relative block bg-white/80 backdrop-blur-sm p-10 border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 text-slate-900 font-black italic text-7xl">01</div>
      <div className="relative z-10">
        <div className="w-16 h-16 bg-gray-50 flex items-center justify-center text-4xl mb-8 group-hover:bg-red-600 group-hover:text-white rounded-2xl shadow-inner transition-all">🏋️‍♂️</div>
        <h3 className="text-xl font-black mb-4 uppercase italic text-slate-900 group-hover:text-red-600">Heavy Weights</h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-6">Olympic-grade plates and racks for serious strength gains.</p>
        <div className="w-8 h-1 bg-gray-200 group-hover:w-full group-hover:bg-red-600 transition-all"></div>
      </div>
    </Link>
  );
}

function ProCardioCard() {
  return (
    <Link to="/features/pro-cardio" className="relative block bg-white/80 backdrop-blur-sm p-10 border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 text-slate-900 font-black italic text-7xl">02</div>
      <div className="relative z-10">
        <div className="w-16 h-16 bg-gray-50 flex items-center justify-center text-4xl mb-8 group-hover:bg-red-600 group-hover:text-white rounded-2xl shadow-inner transition-all">🏃‍♂️</div>
        <h3 className="text-xl font-black mb-4 uppercase italic text-slate-900 group-hover:text-red-600">Pro Cardio</h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-6">High-end treadmills and HIIT machines to boost endurance.</p>
        <div className="w-8 h-1 bg-gray-200 group-hover:w-full group-hover:bg-red-600 transition-all"></div>
      </div>
    </Link>
  );
}

function FlexibilityCard() {
  return (
    <Link to="/features/flexibility" className="relative block bg-white/80 backdrop-blur-sm p-10 border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 text-slate-900 font-black italic text-7xl">03</div>
      <div className="relative z-10">
        <div className="w-16 h-16 bg-gray-50 flex items-center justify-center text-4xl mb-8 group-hover:bg-red-600 group-hover:text-white rounded-2xl shadow-inner transition-all">🧘‍♂️</div>
        <h3 className="text-xl font-black mb-4 uppercase italic text-slate-900 group-hover:text-red-600">Flexibility</h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-6">Dedicated space for mobility, yoga, and recovery sessions.</p>
        <div className="w-8 h-1 bg-gray-200 group-hover:w-full group-hover:bg-red-600 transition-all"></div>
      </div>
    </Link>
  );
}

function BoxingCard() {
  return (
    <Link to="/features/boxing" className="relative block bg-white/80 backdrop-blur-sm p-10 border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 text-slate-900 font-black italic text-7xl">04</div>
      <div className="relative z-10">
        <div className="w-16 h-16 bg-gray-50 flex items-center justify-center text-4xl mb-8 group-hover:bg-red-600 group-hover:text-white rounded-2xl shadow-inner transition-all">🥊</div>
        <h3 className="text-xl font-black mb-4 uppercase italic text-slate-900 group-hover:text-red-600">Boxing Area</h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-6">Professional rings and heavy bags for combat training.</p>
        <div className="w-8 h-1 bg-gray-200 group-hover:w-full group-hover:bg-red-600 transition-all"></div>
      </div>
    </Link>
  );
}

export default Features;
