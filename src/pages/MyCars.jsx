import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCar, FaPlus, FaCheckCircle, FaExclamationTriangle, FaTrash, FaEdit, FaEye, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import { carService } from '../services';
import toast from 'react-hot-toast';
import CarLoader from '../components/common/CarLoader';

const MyCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = async () => {
    try {
      setLoading(true);
      const res = await carService.getMyCars();
      setCars(res.data?.cars || []);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Permanently decommission this asset listing?')) return;
    try {
      await carService.deleteCar(id);
      toast.success('Asset decommissioned');
      load();
    } catch (e) { toast.error(e.message); }
  };

  const handleToggle = async (id) => {
    try {
      await carService.toggleAvailability(id);
      toast.success('System availability toggled');
      load();
    } catch (e) { toast.error(e.message); }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-dark-900 py-16 px-4 selection:bg-brand-green selection:text-dark-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-xs font-black text-brand-green uppercase tracking-[0.5em] mb-4">Internal Garage</h1>
            <h2 className="text-5xl font-black text-white tracking-tighter uppercase leading-none">
              MY ASSET <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-cyan-400">PORTFOLIO.</span>
            </h2>
          </div>
          <Link to="/add-car" className="btn-cyber flex items-center gap-3">
            <FaPlus /> DEPLOY NEW ASSET
          </Link>
        </motion.div>

        {loading ? (
          <CarLoader />
        ) : cars.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32 bg-dark-800/20 border border-white/5 rounded-3xl"
          >
            <FaCar className="text-6xl text-gray-800 mx-auto mb-6 opacity-20" />
            <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-2">No Uplinks Established</h3>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest max-w-xs mx-auto mb-8">Your registry is currently empty. Start monetizing your fleet today.</p>
            <Link to="/add-car" className="btn-cyber inline-flex items-center gap-2">List Your First Car</Link>
          </motion.div>
        ) : (
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="grid grid-cols-1 gap-6">
              {cars.map(car => (
                <motion.div
                  key={car._id}
                  variants={itemVariants}
                  className="card bg-dark-800/40 backdrop-blur-xl border-white/5 p-6 rounded-2xl group hover:border-brand-green/20 transition-all duration-500"
                >
                  <div className="flex flex-col lg:flex-row gap-8 items-center">
                    {/* Thumbnail */}
                    <div className="w-full lg:w-48 h-32 bg-dark-900 rounded-xl overflow-hidden flex-shrink-0 border border-white/5 relative">
                      {car.images?.[0]?.url
                        ? <img src={car.images[0].url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        : <div className="w-full h-full flex items-center justify-center text-4xl bg-dark-900 opacity-20">🚗</div>}
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent pointer-events-none" />
                    </div>

                    {/* Metadata */}
                    <div className="flex-1 text-center lg:text-left">
                      <div className="flex flex-wrap justify-center lg:justify-start gap-3 items-center mb-4">
                        <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{car.brand} {car.model}</h3>
                        <div className="flex gap-2">
                          <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${car.isApproved ? 'bg-brand-green/10 text-brand-green border-brand-green/20' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'}`}>
                            {car.isApproved ? 'Verified' : 'Review Phase'}
                          </span>
                          <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${car.isAvailable ? 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20 shadow-[0_0_10px_rgba(6,182,212,0.2)]' : 'bg-gray-800 text-gray-500 border-white/5'}`}>
                            {car.isAvailable ? 'Active' : 'Offline'}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                        <span className="flex items-center gap-2"><FaMapMarkerAlt className="text-brand-green" /> {car.city}</span>
                        <span className="flex items-center gap-2 text-white">₹{car.pricePerDay} <span className="text-gray-600 font-black">/ Day</span></span>
                        <span className="flex items-center gap-2"><FaCalendarAlt /> {car.year} Model</span>
                      </div>
                    </div>

                    {/* Control Terminal */}
                    <div className="flex flex-wrap justify-center gap-3 items-center border-t lg:border-t-0 lg:border-l border-white/5 pt-6 lg:pt-0 lg:pl-8">
                      <Link to={`/cars/${car._id}`} className="p-3 bg-dark-900 rounded-lg text-gray-500 hover:text-brand-green hover:border-brand-green/30 border border-white/5 transition-all" title="View Public Page">
                        <FaEye />
                      </Link>
                      <button onClick={() => navigate(`/edit-car/${car._id}`)} className="p-3 bg-dark-900 rounded-lg text-gray-500 hover:text-cyan-500 hover:border-cyan-500/30 border border-white/5 transition-all" title="Edit Configuration">
                        <FaEdit />
                      </button>
                      <button onClick={() => handleToggle(car._id)} className={`px-4 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] border transition-all ${car.isAvailable ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20 hover:bg-yellow-500 hover:text-dark-900' : 'bg-brand-green/10 text-brand-green border-brand-green/20 hover:bg-brand-green hover:text-dark-900'}`}>
                        {car.isAvailable ? 'Offline' : 'Online'}
                      </button>
                      <button onClick={() => handleDelete(car._id)} className="p-3 bg-red-500/10 rounded-lg text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20 transition-all" title="Decommission Asset">
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MyCars;
