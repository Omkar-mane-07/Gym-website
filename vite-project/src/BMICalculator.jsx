import React, { useState } from 'react';

const BMICalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();

    if (weight > 0 && height > 0) {
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);

      if (bmiValue < 18.5) {
        setMessage('Underweight');
      } else if (bmiValue >= 18.5 && bmiValue < 25) {
        setMessage('Healthy Weight');
      } else if (bmiValue >= 25 && bmiValue < 30) {
        setMessage('Overweight');
      } else {
        setMessage('Obese');
      }
    } else {
      alert('Please enter valid values');
    }
  };

  return (
    <section className="relative py-24 px-6 overflow-hidden bg-white">
      {/* Background Image Layer - Sharp and Clear */}
      <div className="absolute inset-0">
        <img 
          src="/bmi.jpg" 
          alt="Gym Background" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute   "></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto bg-white/90 p-8 md:p-12 shadow-2xl border border-gray-100 rounded-2xl">
        <div className="text-center mb-10">
          <h2 className="text-sm font-bold text-red-600 uppercase tracking-widest mb-2">Health Tools</h2>
          <h3 className="text-4xl font-black text-slate-900 uppercase italic">BMI Calculator</h3>
        </div>

        <form onSubmit={calculateBMI} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col">
            <label className="font-bold text-slate-700 mb-2 uppercase text-xs">Weight (kg)</label>
            <input
              type="number"
              placeholder="e.g. 75"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="bg-gray-50 border-2 border-gray-100 p-4 focus:border-red-600 outline-none font-bold transition-all"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-bold text-slate-700 mb-2 uppercase text-xs">Height (cm)</label>
            <input
              type="number"
              placeholder="e.g. 175"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="bg-gray-50 border-2 border-gray-100 p-4 focus:border-red-600 outline-none font-bold transition-all"
            />
          </div>

          <button
            type="submit"
            className="md:col-span-2 bg-slate-900 text-white py-5 font-black uppercase tracking-widest hover:bg-red-600 transition-colors"
          >
            Calculate Now
          </button>
        </form>

        {bmi && (
          <div className="mt-12 text-center p-8 bg-slate-900 text-white rounded-xl animate-fade-in">
            <p className="text-gray-400 uppercase font-bold text-sm tracking-widest mb-2">Your BMI is</p>
            <h4 className="text-6xl font-black italic text-red-500 mb-4">{bmi}</h4>
            <p className="text-xl font-bold uppercase tracking-tighter">Result: {message}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BMICalculator;
