import React from 'react';
import { useParams, Link } from 'react-router-dom';

const FeatureDetail = () => {
  const { path } = useParams();

  let title = "";
  let description = "";
  let image = "";
  let specs = [];

  if (path === "heavy-weights") {
    title = "Heavy Weights";
    description = "Our powerlifting zone features Olympic-grade plates, competition bars, and custom racks built for those who take strength seriously.";
    image = "https://images.unsplash.com";
    specs = ["12 Olympic Power Cages", "Dumbbells up to 80kg", "Deadlift Platforms"];
  } 
  else if (path === "pro-cardio") {
    title = "Pro Cardio";
    description = "Boost your endurance with high-end treadmills, curved self-powered runners, and HIIT-focused air bikes.";
    image = "https://images.unsplash.com";
    specs = ["Curved Speed Runners", "Assault AirBikes", "Smart Heart-Rate Tracking"];
  } 
  else if (path === "flexibility") {
    title = "Flexibility";
    description = "Dedicated recovery zones for yoga, deep stretching, and mobility work to keep your body performing at its peak.";
    image = "https://images.unsplash.com";
    specs = ["Heated Yoga Studio", "Percussion Massagers", "Mobility Workshops"];
  } 
  else if (path === "boxing") {
    title = "Boxing Area";
    description = "Enter the ring with professional heavy bags, speed bags, and elite combat coaching for all skill levels.";
    image = "https://images.unsplash.com";
    specs = ["Full-Sized Boxing Ring", "20+ Heavy Bags", "Combat HIIT Classes"];
  }

  return (
    <div className="bg-white min-h-screen pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <Link to="/" className="text-red-600 font-bold text-xs uppercase tracking-widest mb-8 block">← Back to Home</Link>
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 uppercase italic tracking-tighter mb-6">
            {title.split(' ')[0]} <span className="text-red-600">{title.split(' ')[1]}</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed font-medium">{description}</p>
          <div className="space-y-4 mb-10">
            {specs.map((s, i) => (
              <div key={i} className="flex items-center font-black text-slate-800 uppercase italic tracking-tight text-lg">
                <span className="text-red-600 mr-4">+</span> {s}
              </div>
            ))}
          </div>
          <Link to="/join" className="inline-block bg-slate-900 text-white px-12 py-5 font-black uppercase tracking-widest hover:bg-red-600 transition-all">
            Join the Section
          </Link>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-2xl">
          <img src={image} alt={title} className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700" />
        </div>
      </div>
    </div>
  );
};

export default FeatureDetail;
