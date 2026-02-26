import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaGasPump, FaCogs, FaUsers, FaStar, FaFilter, FaRedo } from 'react-icons/fa';
import { carService } from '../services';
import toast from 'react-hot-toast';
import CarLoader from '../components/common/CarLoader';

const FUEL_TYPES = ['PETROL', 'DIESEL', 'ELECTRIC', 'HYBRID', 'CNG'];
const TRANSMISSIONS = ['MANUAL', 'AUTOMATIC'];

const CarsList = () => {
  const [cars, setCars] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', city: '', fuelType: '', transmission: '', minPrice: '', maxPrice: '' });
  const [page, setPage] = useState(1);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const active = Object.fromEntries(Object.entries({ ...filters, page, limit: 9 }).filter(([, v]) => v !== ''));
      const res = await carService.getAllCars(active);
      setCars(res.data?.cars || []);
      setPagination(res.data?.pagination || {});
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCars(); }, [page]);

  const handleSearch = (e) => { e.preventDefault(); setPage(1); fetchCars(); };
  const handleReset = () => {
    setFilters({ search: '', city: '', fuelType: '', transmission: '', minPrice: '', maxPrice: '' });
    setPage(1);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 py-16 px-4 selection:bg-brand-green selection:text-dark-900">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              className="w-20 h-1 bg-brand-green mb-6 origin-left"
            />
            <h1 className="text-xs font-black text-brand-green uppercase tracking-[0.5em] mb-4">Elite Collection</h1>
            <h2 className="text-6xl font-black text-white tracking-tighter uppercase leading-none">
              The Digital <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-cyan-400">Inventory.</span>
            </h2>
          </div>
          <div className="max-w-xs">
            <p className="text-gray-500 text-sm font-medium leading-relaxed mb-6">
              Precision engineered, verified for quality. Discover the future of automated car rentals.
            </p>
            <div className="flex gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-dark-900 bg-dark-800" />
                ))}
              </div>
              <span className="text-[10px] font-black text-white uppercase self-center tracking-widest">
                +2.4k Active Drivers
              </span>
            </div>
          </div>
        </motion.div>

        {/* Dynamic Filters Area */}
        <motion.div
          className="relative z-10 card mb-16 border-white/5 bg-dark-800/40 backdrop-blur-2xl p-8 rounded-3xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <FaFilter className="text-brand-green text-xs" />
            <h3 className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Refine Search</h3>
            <button onClick={handleReset} className="ml-auto text-[9px] font-bold text-gray-500 hover:text-white transition-colors flex items-center gap-2 uppercase tracking-widest">
              <FaRedo className="text-[8px]" /> Reset Base
            </button>
          </div>

          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="label">Identity</label>
              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm" />
                <input className="input pl-12 bg-dark-900/50 border-white/5" placeholder="BMW, Tesla..." value={filters.search} onChange={e => setFilters(f => ({ ...f, search: e.target.value }))} />
              </div>
            </div>

            <div>
              <label className="label">Location</label>
              <div className="relative">
                <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm" />
                <input className="input pl-12 bg-dark-900/50 border-white/5" placeholder="City" value={filters.city} onChange={e => setFilters(f => ({ ...f, city: e.target.value }))} />
              </div>
            </div>

            <div>
              <label className="label">Fuel Source</label>
              <select className="input bg-dark-900/50 border-white/5" value={filters.fuelType} onChange={e => setFilters(f => ({ ...f, fuelType: e.target.value }))}>
                <option value="">All Power</option>
                {FUEL_TYPES.map(f => <option key={f}>{f}</option>)}
              </select>
            </div>

            <div>
              <label className="label">Mechanism</label>
              <select className="input bg-dark-900/50 border-white/5" value={filters.transmission} onChange={e => setFilters(f => ({ ...f, transmission: e.target.value }))}>
                <option value="">Any Mode</option>
                {TRANSMISSIONS.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className="label">Price/Day</label>
              <input className="input bg-dark-900/50 border-white/5" placeholder="Min ₹" type="number" value={filters.minPrice} onChange={e => setFilters(f => ({ ...f, minPrice: e.target.value }))} />
            </div>

            <div className="flex items-end gap-2">
              <div className="flex-1">
                <label className="label">Ceiling</label>
                <input className="input bg-dark-900/50 border-white/5" placeholder="Max ₹" type="number" value={filters.maxPrice} onChange={e => setFilters(f => ({ ...f, maxPrice: e.target.value }))} />
              </div>
              <button type="submit" className="btn-cyber !py-3 !px-6 flex items-center justify-center">
                <FaSearch />
              </button>
            </div>
          </form>
        </motion.div>

        {/* Results Area */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <CarLoader />
            </motion.div>
          ) : cars.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-32"
            >
              <div className="text-6xl mb-6 opacity-20">📡</div>
              <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-2">No Uplink Established</h3>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Adjust your parameters and retry the sync.</p>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
            >
              {cars.map(car => (
                <motion.div key={car._id} variants={cardVariants} whileHover={{ y: -10 }}>
                  <Link to={`/cars/${car._id}`} className="card group block overflow-hidden p-0 border-white/5 bg-dark-800/60 hover:border-brand-green/40 transition-all duration-500 h-full">
                    {/* Image Section */}
                    <div className="h-64 bg-dark-900 overflow-hidden relative">
                      {car.images?.[0]?.url
                        ? <img src={car.images[0].url} alt={car.model} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        : <div className="w-full h-full flex items-center justify-center text-gray-700 text-4xl bg-dark-900">🚗</div>}

                      <div className="absolute top-5 left-5">
                        <span className="bg-brand-green/20 backdrop-blur-md border border-brand-green/30 text-brand-green px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">
                          Premium Tier
                        </span>
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-dark-800 to-transparent" />
                    </div>

                    {/* Content Section */}
                    <div className="p-8">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h3 className="font-black text-white text-2xl uppercase tracking-tighter group-hover:text-brand-green transition-colors">{car.brand}</h3>
                          <p className="text-gray-500 font-bold uppercase tracking-[0.2em] text-[10px]">{car.model} · {car.year}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block mb-1">Daily Access</span>
                          <span className="text-3xl font-black text-white leading-none">₹{car.pricePerDay}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 py-6 border-y border-white/5 mb-6">
                        <div className="text-center">
                          <FaGasPump className="text-brand-green mx-auto mb-2 text-xs" />
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{car.fuelType}</span>
                        </div>
                        <div className="text-center border-x border-white/5">
                          <FaCogs className="text-brand-green mx-auto mb-2 text-xs" />
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{car.transmission}</span>
                        </div>
                        <div className="text-center">
                          <FaUsers className="text-brand-green mx-auto mb-2 text-xs" />
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{car.seats} Seats</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FaMapMarkerAlt className="text-gray-600 text-xs" />
                          <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{car.city}</span>
                        </div>
                        {car.averageRating > 0 && (
                          <div className="flex items-center gap-2 bg-yellow-400/10 text-yellow-500 px-3 py-1 rounded-full text-[10px] font-black">
                            <FaStar /> {car.averageRating.toFixed(1)}
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Improved Pagination */}
        {!loading && pagination.pages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center items-center gap-3"
          >
            {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className={`w-10 h-10 rounded-xl text-xs font-black transition-all duration-500 border ${p === page ? 'bg-brand-green text-dark-900 border-brand-green shadow-glow-green scale-110' : 'bg-dark-800 text-gray-500 border-white/5 hover:border-white/20 hover:text-white'}`}
              >
                {String(p).padStart(2, '0')}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CarsList;
