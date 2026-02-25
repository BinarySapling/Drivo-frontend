import { Link } from 'react-router-dom';
import { FaCar, FaShieldAlt, FaClock, FaCheckCircle } from 'react-icons/fa';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-900/50 to-dark-900" />
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-green/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-green/10 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter leading-none">
              DRIVE THE <br />
              <span className="text-brand-green">FUTURE.</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-gray-400 font-medium leading-relaxed max-w-xl">
              Experience the next generation of car rental. Premium vehicles, seamless digital booking, and absolute freedom.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/cars" className="btn-primary flex items-center group">
                EXPLORE FLEET
                <FaCar className="ml-3 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/register" className="btn-secondary">
                JOIN THE CLUB
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-dark-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <h2 className="text-xs font-black text-brand-green uppercase tracking-[0.3em] mb-3">The Drivo Advantage</h2>
              <h3 className="text-4xl font-black text-white tracking-tight">WHY CHOOSE US<span className="text-brand-green">?</span></h3>
            </div>
            <p className="text-gray-500 max-w-md text-sm font-medium">We've redefined the rental experience with a focus on luxury, security, and absolute convenience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="card group hover:bg-white/5 transition-all duration-500">
              <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6 border border-brand-green/20 group-hover:scale-110 transition-transform duration-500">
                <FaCar className="text-2xl text-brand-green" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">Elite Fleet</h4>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">Curated selection of high-performance and luxury vehicles.</p>
            </div>

            <div className="card group hover:bg-white/5 transition-all duration-500">
              <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6 border border-brand-green/20 group-hover:scale-110 transition-transform duration-500">
                <FaShieldAlt className="text-2xl text-brand-green" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">Secured</h4>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">Smart contracts and full insurance coverage for every ride.</p>
            </div>

            <div className="card group hover:bg-white/5 transition-all duration-500">
              <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6 border border-brand-green/20 group-hover:scale-110 transition-transform duration-500">
                <FaClock className="text-2xl text-brand-green" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">On-Call</h4>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">Concierge-level support available throughout your journey.</p>
            </div>

            <div className="card group hover:bg-white/5 transition-all duration-500">
              <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6 border border-brand-green/20 group-hover:scale-110 transition-transform duration-500">
                <FaCheckCircle className="text-2xl text-brand-green" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">Instant</h4>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">Papers-free digital onboarding and instant confirmation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black py-24 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-5xl font-black text-white mb-6 uppercase tracking-tight">Ready to hit the road?</h2>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto font-medium">
            Join the community of elite drivers and experience premium mobility today.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/cars" className="btn-primary">
              EXPLORE FLEET
            </Link>
            <Link to="/register" className="btn-secondary">
              CREATE ACCOUNT
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
