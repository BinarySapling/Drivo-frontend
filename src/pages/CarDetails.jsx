import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCar, FaMapMarkerAlt, FaGasPump, FaCogs, FaUsers, FaStar, FaRupeeSign, FaArrowLeft, FaShieldAlt, FaCalendarCheck } from 'react-icons/fa';
import { carService, bookingService } from '../services';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({ startDate: '', endDate: '', specialRequests: '' });
  const [submitting, setSubmitting] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    carService.getCarById(id)
      .then(res => setCar(res.data?.car))
      .catch(e => { toast.error(e.message); navigate('/cars'); })
      .finally(() => setLoading(false));
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { navigate('/login'); return; }
    if (!booking.startDate || !booking.endDate) { toast.error('Please select dates'); return; }
    try {
      setSubmitting(true);
      await bookingService.createBooking({ carId: car._id, ...booking });
      toast.success('Booking created! Check My Bookings for status.');
      navigate('/my-bookings');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const nights = booking.startDate && booking.endDate
    ? Math.max(0, Math.ceil((new Date(booking.endDate) - new Date(booking.startDate)) / 86400000))
    : 0;

  if (loading) return <div className="flex justify-center items-center min-h-screen bg-dark-900"><div className="spinner" /></div>;
  if (!car) return null;

  return (
    <div className="min-h-screen bg-dark-900 py-12 px-4 selection:bg-brand-green selection:text-dark-900">
      <div className="max-w-7xl mx-auto">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/cars')}
          className="group flex items-center gap-2 text-gray-500 hover:text-brand-green transition-colors mb-10 font-bold uppercase tracking-widest text-[10px]"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to Fleet
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* High-End Gallery */}
            <motion.div
              className="relative rounded-3xl overflow-hidden bg-dark-800 border border-white/5 shadow-2xl group"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="h-[500px] relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={imgIdx}
                    src={car.images[imgIdx]?.url || '/placeholder-car.png'}
                    alt=""
                    className="w-full h-full object-cover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent pointer-events-none" />

                {car.images?.length > 1 && (
                  <>
                    <button onClick={() => setImgIdx(i => (i - 1 + car.images.length) % car.images.length)} className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-brand-green hover:text-dark-900 backdrop-blur-md text-white rounded-full w-12 h-12 flex items-center justify-center transition-all border border-white/10">‹</button>
                    <button onClick={() => setImgIdx(i => (i + 1) % car.images.length)} className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-brand-green hover:text-dark-900 backdrop-blur-md text-white rounded-full w-12 h-12 flex items-center justify-center transition-all border border-white/10">›</button>
                  </>
                )}

                <div className="absolute top-8 left-8">
                  <span className="bg-brand-green/20 backdrop-blur-xl border border-brand-green/30 text-brand-green px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-glow-green">
                    Premium Listing
                  </span>
                </div>
              </div>

              {/* Thumbnails */}
              {car.images?.length > 1 && (
                <div className="flex gap-4 p-6 bg-dark-800/80 backdrop-blur-xl border-t border-white/5 overflow-x-auto">
                  {car.images.map((img, i) => (
                    <motion.button
                      key={i}
                      onClick={() => setImgIdx(i)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-24 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${i === imgIdx ? 'border-brand-green' : 'border-white/10 opacity-50 hover:opacity-100'}`}
                    >
                      <img src={img.url} alt="" className="w-full h-full object-cover" />
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Architecture */}
            <motion.div
              className="card bg-dark-800/40 backdrop-blur-2xl border-white/5 p-10 rounded-3xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-10 border-b border-white/5 pb-10">
                <div>
                  <h1 className="text-4xl font-black text-white tracking-tighter uppercase mb-2">{car.brand} {car.model}</h1>
                  <div className="flex items-center gap-4 text-gray-500 font-bold uppercase tracking-[0.2em] text-[10px]">
                    <span>{car.year} Production</span>
                    <span className="w-1 h-1 bg-gray-700 rounded-full" />
                    <span className="flex items-center gap-1.5"><FaMapMarkerAlt className="text-brand-green" /> {car.city}</span>
                  </div>
                </div>
                <div className="bg-brand-green/10 border border-brand-green/20 rounded-2xl p-6 text-right">
                  <span className="text-[9px] font-black text-brand-green uppercase tracking-widest block mb-1">Contract Daily Rate</span>
                  <div className="flex items-center justify-end text-3xl font-black text-brand-green">
                    <FaRupeeSign className="text-lg" />
                    {car.pricePerDay}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-12">
                {[
                  { label: 'Energy Source', val: car.fuelType, icon: FaGasPump },
                  { label: 'Transmission', val: car.transmission, icon: FaCogs },
                  { label: 'Max Occupancy', val: `${car.seats} Seats`, icon: FaUsers },
                  { label: 'Efficiency', val: car.mileage ? `${car.mileage} km/l` : 'N/A', icon: FaShieldAlt },
                ].map(({ label, val, icon: Icon }) => (
                  <div key={label} className="bg-dark-900/50 rounded-2xl p-5 border border-white/5 text-center group hover:border-brand-green/30 transition-colors">
                    <Icon className="text-brand-green mx-auto mb-3 text-lg opacity-60 group-hover:opacity-100 transition-opacity" />
                    <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mb-1">{label}</p>
                    <p className="font-bold text-white uppercase text-xs">{val}</p>
                  </div>
                ))}
              </div>

              {car.description && (
                <div className="space-y-4 mb-10">
                  <h3 className="text-xs font-black text-white uppercase tracking-[0.3em] flex items-center gap-2">
                    <span className="w-4 h-[1px] bg-brand-green" /> Executive Summary
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-medium">{car.description}</p>
                </div>
              )}

              {car.features?.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xs font-black text-white uppercase tracking-[0.3em] flex items-center gap-2">
                    <span className="w-4 h-[1px] bg-brand-green" /> Systems & Features
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {car.features.map(f => (
                      <span key={f} className="bg-dark-900 border border-white/10 text-gray-500 text-[9px] font-black uppercase tracking-widest px-4 py-2 rounded-lg group-hover:bg-brand-green group-hover:text-dark-900 transition-colors">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar / Booking Column */}
          <div className="lg:col-span-4">
            <motion.div
              className="card bg-dark-800 border-white/10 p-8 rounded-3xl sticky top-8 shadow-3xl"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <FaCalendarCheck className="text-brand-green" />
                <h2 className="text-xl font-black text-white uppercase tracking-tighter">Reservation Hub</h2>
              </div>

              {!isAuthenticated ? (
                <div className="text-center bg-dark-900 rounded-2xl p-8 border border-white/5">
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-6">Unauthorized Access</p>
                  <button onClick={() => navigate('/login')} className="btn-cyber w-full py-4 text-xs font-black">Identify Yourself</button>
                </div>
              ) : user?.id === car.renterId?._id || user?._id === car.renterId?._id ? (
                <div className="bg-brand-green/5 border border-brand-green/10 rounded-2xl p-8 text-center">
                  <FaCar className="text-3xl text-brand-green mx-auto mb-4" />
                  <p className="text-brand-green text-[10px] font-black uppercase tracking-widest">Asset Management Mode</p>
                  <p className="text-xs text-gray-500 mt-2">You are viewing your own asset listing.</p>
                </div>
              ) : (
                <form onSubmit={handleBook} className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="label">Operational Interval - Start</label>
                      <input className="input bg-dark-900/50 border-white/10 focus:border-brand-green" type="date" min={today} value={booking.startDate} onChange={e => setBooking(b => ({ ...b, startDate: e.target.value }))} required />
                    </div>
                    <div className="space-y-2">
                      <label className="label">Operational Interval - End</label>
                      <input className="input bg-dark-900/50 border-white/10 focus:border-brand-green" type="date" min={booking.startDate || today} value={booking.endDate} onChange={e => setBooking(b => ({ ...b, endDate: e.target.value }))} required />
                    </div>
                    <div className="space-y-2">
                      <label className="label">Protocols / Requests</label>
                      <textarea className="input bg-dark-900/50 border-white/10 focus:border-brand-green h-24" placeholder="Mention any extra logistics..." value={booking.specialRequests} onChange={e => setBooking(b => ({ ...b, specialRequests: e.target.value }))} />
                    </div>
                  </div>

                  <AnimatePresence>
                    {nights > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-brand-green/5 border border-brand-green/20 rounded-2xl p-6 text-sm"
                      >
                        <div className="flex justify-between text-gray-400 mb-2">
                          <span className="font-medium uppercase tracking-[0.1em] text-[10px]">{nights} Cycles × ₹{car.pricePerDay}</span>
                          <span className="text-white">₹{nights * car.pricePerDay}</span>
                        </div>
                        <div className="flex justify-between font-black text-brand-green pt-3 border-t border-brand-green/10">
                          <span className="uppercase tracking-widest text-xs">Total Revenue Allocation</span>
                          <span className="text-xl">₹{nights * car.pricePerDay}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button type="submit" disabled={submitting} className="btn-cyber w-full py-5 text-sm group">
                    {submitting ? (
                      <span className="flex items-center justify-center gap-3">
                        <div className="w-4 h-4 border-2 border-dark-900 border-t-transparent rounded-full animate-spin" />
                        TRANSMITTING...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-3 italic">
                        INITIALIZE RENTAL
                        <FaCalendarCheck className="opacity-40 group-hover:opacity-100 transition-opacity" />
                      </span>
                    )}
                  </button>
                </form>
              )}

              <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em]">Owner Identification</h4>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-dark-900 border border-white/10 flex items-center justify-center text-xs font-black text-brand-green">
                    {car.renterId?.name?.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-black text-white uppercase">{car.renterId?.name}</p>
                    <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">Verified Multi-Asset Owner</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
