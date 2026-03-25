import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Pricing from './Pricing';
import Join from './Join';
import Home from './Home';
import HeavyWeights from './HeavyWeights';
import Features from './Features';
import ProCardio from './Procardio';
import Flexibility from './Flexible';
import Boxing from './BoxingArea';

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
                <Route path="/features" element={<Features />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/features/heavy-weights" element={<HeavyWeights />} />
               
                <Route path="/features/pro-cardio" element={<ProCardio />} />
                <Route path="/features/flexibility" element={<Flexibility />} /> 
                 <Route path="/features/boxing" element={<Boxing />} /> 
                                 <Route path="/join" element={<Join />} />

                <Route path="/join/:planId" element={<Join />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
