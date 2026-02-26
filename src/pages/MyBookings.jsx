import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaCheckCircle, FaTimesCircle, FaRupeeSign, FaInfoCircle, FaSearch } from 'react-icons/fa';
import { FiMessageSquare } from 'react-icons/fi';
import { bookingService } from '../services';
import toast from 'react-hot-toast';
import CarLoader from '../components/common/CarLoader';

const STATUS_CONFIG = {
  PENDING: { color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', icon: FaClock, label: 'Awaiting' },
  CONFIRMED: { color: 'text-brand-green', bg: 'bg-brand-green/10', border: 'border-brand-green/20', icon: FaCheckCircle, label: 'Confirmed' },
  COMPLETED: { color: 'text-cyan-500', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', icon: FaCalendarAlt, label: 'Fulfilled' },
  CANCELLED: { color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20', icon: FaTimesCircle, label: 'Terminated' },
};

const BookingCard = ({ booking, onCancel }) => {
  const navigate = useNavigate();
  const car = booking.carId;
  const [cancelling, setCancelling] = useState(false);
  const config = STATUS_CONFIG[booking.status] || STATUS_CONFIG.PENDING;
  const StatusIcon = config.icon;

  const handleCancel = async () => {
    const reason = prompt('Decommission reason (optional):');
    try {
      setCancelling(true);
      await bookingService.cancelBooking(booking._id, reason);
      toast.success('Contract terminated successfully');
      onCancel();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card bg-dark-800/40 backdrop-blur-xl border-white/5 p-6 rounded-2xl flex flex-col md:flex-row gap-6 hover:border-white/10 transition-all duration-300 group"
    >
      <div className="w-full md:w-40 h-28 bg-dark-900 rounded-xl overflow-hidden flex-shrink-0 border border-white/5 relative">
        {car?.images?.[0]?.url
          ? <img src={car.images[0].url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          : <div className="w-full h-full flex items-center justify-center text-3xl opacity-20 bg-dark-900">🚗</div>}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent" />
      </div>

      <div className="flex-1 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-tighter group-hover:text-brand-green transition-colors">{car?.brand} {car?.model}</h3>
            <div className="flex items-center gap-2 text-gray-500 uppercase font-bold text-[9px] tracking-widest mt-1">
              <FaMapMarkerAlt className="text-brand-green" /> {car?.city}
            </div>
          </div>
          <span className={`flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border transition-all duration-500 ${config.bg} ${config.color} ${config.border}`}>
            <StatusIcon className="text-[10px]" /> {config.label}
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-y border-white/5 py-4">
          <div>
            <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest mb-1">Operational Window</p>
            <p className="text-xs font-bold text-white uppercase">{new Date(booking.startDate).toLocaleDateString()} ▸ {new Date(booking.endDate).toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest mb-1">Interval Duration</p>
            <p className="text-xs font-bold text-white uppercase">{booking.numberOfDays} Cycles</p>
          </div>
          <div>
            <p className="text-[8px] font-black text-gray-600 uppercase tracking-widest mb-1">Total Allocation</p>
            <div className="flex items-center text-brand-green font-black text-lg -mt-1">
              <FaRupeeSign className="text-xs" /> {booking.totalPrice}
            </div>
          </div>
        </div>

        {booking.cancellationReason && (
          <div className="flex items-center gap-2 bg-red-500/5 text-red-400 p-3 rounded-xl border border-red-500/10">
            <FaInfoCircle className="text-[10px]" />
            <p className="text-[9px] font-bold uppercase tracking-widest">Termination Root: {booking.cancellationReason}</p>
          </div>
        )}
      </div>

      {(booking.status === 'PENDING' || booking.status === 'CONFIRMED') && (
        <div className="flex flex-col gap-2 items-center md:border-l border-white/5 md:pl-6">
          <button
            onClick={() => navigate(`/chat/${booking._id}`)}
            className="w-full flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-brand-green/10 text-brand-green border border-brand-green/20 text-[9px] font-black uppercase tracking-widest hover:bg-brand-green hover:text-dark-900 transition-all"
          >
            <FiMessageSquare /> Chat
          </button>
          <button
            onClick={handleCancel}
            disabled={cancelling}
            className="w-full px-5 py-2 rounded-xl bg-red-500/10 text-red-500 border border-red-500/20 text-[9px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all"
          >
            {cancelling ? 'Terminating...' : 'Cancel'}
          </button>
        </div>
      )}
    </motion.div>
  );
};

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  const load = async () => {
    try {
      setLoading(true);
      const res = await bookingService.getMyBookings(statusFilter ? { status: statusFilter } : {});
      setBookings(res.data?.bookings || []);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [statusFilter]);

  return (
    <div className="min-h-screen bg-dark-900 py-16 px-4 selection:bg-brand-green selection:text-dark-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-xs font-black text-brand-green uppercase tracking-[0.5em] mb-4">Rental History</h1>
            <h2 className="text-5xl font-black text-white tracking-tighter uppercase leading-tight">
              MY ACTIVE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-cyan-400">CONTRACTS.</span>
            </h2>
          </div>

          <div className="relative group">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-hover:text-brand-green" />
            <select
              className="input pl-12 bg-dark-800/80 border-white/10 w-48 text-xs font-black uppercase tracking-widest focus:ring-brand-green/20"
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
            >
              <option value="">All Lifecycle</option>
              {Object.keys(STATUS_CONFIG).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </motion.div>

        {loading ? (
          <CarLoader />
        ) : bookings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32 bg-dark-800/20 border border-white/5 rounded-3xl"
          >
            <FaCalendarAlt className="text-6xl text-gray-800 mx-auto mb-6 opacity-20" />
            <p className="text-gray-500 text-xs font-black uppercase tracking-widest">No Active Records Found in Registry</p>
          </motion.div>
        ) : (
          <div className="space-y-6">
            <AnimatePresence mode="popLayout">
              {bookings.map(b => <BookingCard key={b._id} booking={b} onCancel={load} />)}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
