import React from 'react';
import { Link } from 'react-router-dom';

const HeavyWeights = () => {
  const specs = [
    { label: 'Plates', value: '10,000kg+ Total Iron' },
    { label: 'Racks', value: '12 Olympic Power Cages' },
    { label: 'Platforms', value: 'Solid Oak Deadlift Zones' },
    { label: 'Dumbbells', value: 'Up to 80kg Pairs' }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <section className="relative h-[60vh] flex items-center justify-center bg-[url('https://images.unsplash.com')] bg-cover bg-center">
        <div className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center p-6 text-center">
          <h1 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter mb-4">
            Heavy <span className="text-red-600">Weights</span>
          </h1>
          <div className="h-1 w-24 bg-red-600"></div>
        </div>
      </section>

      {/* Detail Content */}
      <section className="py-24 px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-sm font-bold text-red-600 uppercase tracking-[0.3em] mb-4">Elite Equipment</h2>
          <h3 className="text-4xl font-black text-slate-900 uppercase italic mb-8">Built for <span className="underline decoration-red-600">Pure Strength</span></h3>
          <p className="text-slate-600 text-lg leading-relaxed mb-8 font-medium">
            Our weight room isn't just a gym—it's a sanctuary for strength. We've curated the world's finest Olympic-grade plates, calibrated bars, and custom-built racks to ensure your training is safe, effective, and limitless.
          </p>
          <div className="grid grid-cols-2 gap-6">
            {specs.map((s, i) => (
              <div key={i} className="border-l-4 border-slate-900 pl-4 py-2">
                <p className="text-xs font-black text-red-600 uppercase tracking-widest">{s.label}</p>
                <p className="text-slate-900 font-bold">{s.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Feature List */}
        <div className="bg-gray-50 p-10 rounded-2xl border border-gray-100">
          <h4 className="text-2xl font-black uppercase italic mb-8 text-slate-900">What's Included</h4>
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <span className="bg-red-600 text-white p-1 rounded-full text-xs">✓</span>
              <p className="text-slate-700 font-bold">Eleiko Competition Plates & Bars</p>
            </li>
            <li className="flex items-start gap-4">
              <span className="bg-red-600 text-white p-1 rounded-full text-xs">✓</span>
              <p className="text-slate-700 font-bold">Specialty Bars (Safety Squat, Trap, Swiss)</p>
            </li>
            <li className="flex items-start gap-4">
              <span className="bg-red-600 text-white p-1 rounded-full text-xs">✓</span>
              <p className="text-slate-700 font-bold">Chalk Permitted Environment</p>
            </li>
          </ul>
          
          <div className="mt-12 flex flex-col gap-4">
            <Link to="/join/performance" className="bg-slate-900 text-white text-center py-5 font-black uppercase tracking-widest hover:bg-red-600 transition-colors">
              Join This Section
            </Link>
            <Link to="/features" className="text-slate-400 text-center font-bold uppercase text-xs tracking-widest hover:text-slate-900 transition">
              ← Back to Capabilities
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeavyWeights;
