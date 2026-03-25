import { Link } from "react-router-dom";

const Pricing = () => {
  const plans = [
    { name: 'Starter', price: '29', features: ['Daily Access', 'Locker Room', 'Basic App'] },
    { name: 'Performance', price: '59', features: ['All Starter', 'Group Classes', 'Guest Passes'], active: true },
    { name: 'Champion', price: '89', features: ['All Performance', 'Private Coach', 'Nutrient Bar'] }
  ];
  return (
    <section className="py-24 bg-gray-50 px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-black uppercase italic italic text-slate-900">Membership Plans</h2>
        <div className="h-1 w-20 bg-red-600 mx-auto mt-4"></div>
      </div>
      <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
        {plans.map((p, i) => (
          <div key={i} className={`p-12 w-full max-w-sm border-2 ${p.active ? 'border-red-600 bg-white shadow-xl' : 'border-gray-200 bg-white'}`}>
            <h3 className="text-lg font-black uppercase text-slate-500 mb-2">{p.name}</h3>
            <div className="flex items-baseline mb-8">
              <span className="text-5xl font-black text-slate-900">${p.price}</span>
              <span className="text-slate-400 ml-2">/month</span>
            </div>
            <ul className="mb-10 space-y-4">
              {p.features.map((f, j) => (
                <li key={j} className="flex items-center font-bold text-slate-600 text-sm">
                  <span className="text-red-600 mr-3">✓</span> {f}
                </li>
              ))}
            </ul>
           <Link 
  to={`/join/${p.name.toLowerCase()}`} 
  className={`block text-center w-full py-4 font-black uppercase tracking-widest transition-all duration-300 ${
    p.active 
    ? 'bg-red-600 text-white hover:bg-slate-900 shadow-lg' 
    : 'bg-slate-900 text-white hover:bg-red-600'
  }`}
>
  Get Started
</Link>

          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing