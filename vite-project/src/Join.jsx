import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const Join = () => {
  const { planId } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const onsubmits = (e) => {
    e.preventDefault();
    if (name === "" || email === "") {
      alert("Please fill the information first");
    } else {
      alert(`Membership confirmed for ${planId} plan!`);
    }
  };

  let description = "";
  if (planId === "starter") {
    description = "Great for beginners looking to get consistent.";
  } else if (planId === "performance") {
    description = "Our most popular choice for dedicated athletes.";
  } else {
    description = "The ultimate package for champions and pros.";
  }

  return (
    <div className="py-32 px-6 text-center max-w-4xl mx-auto">
      <h2 className="text-5xl font-black italic uppercase text-slate-900 mb-2">
        Joining <span className="text-red-600">{planId}</span>
      </h2>
      <p className="text-slate-500 mb-10 font-medium text-lg italic">{description}</p>
      
      <form onSubmit={onsubmits} className="grid grid-cols-1 gap-4 max-w-md mx-auto">
        <input 
          type="text" placeholder="Full Name" value={name}
          onChange={(e) => setName(e.target.value)}
          className="border-2 border-gray-100 p-4 font-bold focus:border-red-600 outline-none"
        />
        <input 
          type="email" placeholder="Email Address" value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border-2 border-gray-100 p-4 font-bold focus:border-red-600 outline-none"
        />
        <button className="bg-red-600 text-white py-5 font-black uppercase tracking-widest hover:bg-slate-900 transition">
          Confirm Membership
        </button>
      </form>
    </div>
  );
};

export default Join;
