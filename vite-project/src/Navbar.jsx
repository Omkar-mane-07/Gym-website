import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="flex justify-between items-center p-6 bg-white border-b border-gray-100 sticky top-0 z-50">
    <Link to="/">
      <h1 className="text-2xl font-black text-red-600 tracking-tighter italic cursor-pointer">
        IRON<span className="text-slate-900">PULSE</span>
      </h1>
    </Link>
    
    <ul className="hidden md:flex space-x-8 uppercase text-xs font-bold tracking-widest text-slate-600">
      <li className="hover:text-red-600 cursor-pointer transition">
        <Link to="/">Home</Link>
      </li>
      <li className="hover:text-red-600 cursor-pointer transition">
        <Link to="/features">Features</Link>
      </li>
      <li className="hover:text-red-600 cursor-pointer transition">
        <Link to="/pricing">Membership</Link>
      </li>
    </ul>

    <button className="bg-slate-900 text-white px-6 py-2 rounded-sm font-bold hover:bg-red-600 transition duration-300">
      JOIN NOW
    </button>
  </nav>
);

export default Navbar;
