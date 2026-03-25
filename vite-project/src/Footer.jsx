import React from 'react'

const Footer = () => (
  <footer className="py-12 border-t border-zinc-800 text-center text-gray-500 bg-zinc-900">
    <div className="mb-4">
      <h1 className="text-xl font-bold text-red-600">IRON<span className="text-white">PULSE</span></h1>
    </div>
    <p className="text-sm italic">"The only bad workout is the one that didn't happen."</p>
    <p className="mt-6">&copy; {new Date().getFullYear()} IRONPULSE. Built with React & Tailwind.</p>
  </footer>
);

export default Footer