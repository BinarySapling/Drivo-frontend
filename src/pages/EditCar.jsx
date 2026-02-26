import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCar, FaGasPump, FaCogs, FaChair, FaRupeeSign, FaCity, FaArrowLeft, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { carService } from '../services';
import toast from 'react-hot-toast';

const FUEL_TYPES = ['PETROL', 'DIESEL', 'ELECTRIC', 'HYBRID', 'CNG'];
const TRANSMISSIONS = ['MANUAL', 'AUTOMATIC'];

const EditCar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    carService.getCarById(id)
      .then(res => {
        const c = res.data?.car;
        setForm({
          brand: c.brand, model: c.model, year: c.year, city: c.city,
          fuelType: c.fuelType, transmission: c.transmission, seats: c.seats,
          pricePerDay: c.pricePerDay, mileage: c.mileage || '', description: c.description || ''
        });
      })
      .catch(e => { toast.error(e.message); navigate('/my-cars'); })
      .finally(() => setLoading(false));
  }, [id]);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await carService.updateCar(id, form);
      toast.success('Configuration updated! Awaiting re-approval.');
      navigate('/my-cars');
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex justify-center items-center min-h-screen bg-dark-900"><div className="spinner" /></div>;

  return (
    <div className="min-h-screen bg-dark-900 py-16 px-4 selection:bg-brand-green selection:text-dark-900">
      <motion.div
        className="max-w-4xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.button
          onClick={() => navigate('/my-cars')}
          className="group flex items-center gap-2 text-gray-500 hover:text-brand-green transition-colors mb-10 font-bold uppercase tracking-widest text-[10px]"
          variants={itemVariants}
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Abort Edit
        </motion.button>

        <motion.div className="mb-12" variants={itemVariants}>
          <h1 className="text-xs font-black text-brand-green uppercase tracking-[0.4em] mb-4">Registry Management</h1>
          <h2 className="text-5xl font-black text-white tracking-tighter uppercase leading-tight">
            Modify Asset <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-cyan-400">Parameters.</span>
          </h2>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Identity Section */}
          <motion.div className="card bg-dark-800/50 backdrop-blur-xl border-white/5 p-8" variants={itemVariants}>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded-lg bg-brand-green/10 flex items-center justify-center border border-brand-green/20">
                <FaCar className="text-brand-green" />
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-tighter">Asset Identity</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="label">Brand House</label>
                <input required className="input bg-dark-900/50 border-white/10 focus:border-brand-green" value={form.brand} onChange={e => set('brand', e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="label">Model Variant</label>
                <input required className="input bg-dark-900/50 border-white/10 focus:border-brand-green" value={form.model} onChange={e => set('model', e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="label">Production Year</label>
                <input type="number" required className="input bg-dark-900/50 border-white/10" value={form.year} onChange={e => set('year', e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="label">Deployment City</label>
                <div className="relative">
                  <FaCity className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                  <input required className="input pl-12 bg-dark-900/50 border-white/10" value={form.city} onChange={e => set('city', e.target.value)} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Specs Section */}
          <motion.div className="card bg-dark-800/50 backdrop-blur-xl border-white/5 p-8" variants={itemVariants}>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                <FaCogs className="text-cyan-500" />
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-tighter">Technical Specs</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="label">Fuel Type</label>
                <div className="relative">
                  <FaGasPump className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                  <select className="input pl-12 bg-dark-900/50 border-white/10" value={form.fuelType} onChange={e => set('fuelType', e.target.value)}>
                    {FUEL_TYPES.map(f => <option key={f}>{f}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="label">Transmission</label>
                <select className="input bg-dark-900/50 border-white/10" value={form.transmission} onChange={e => set('transmission', e.target.value)}>
                  {TRANSMISSIONS.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="label">Seats</label>
                <div className="relative">
                  <FaChair className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                  <input type="number" required className="input pl-12 bg-dark-900/50 border-white/10" value={form.seats} onChange={e => set('seats', e.target.value)} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="space-y-2">
                <label className="label">Revenue / Day (₹)</label>
                <div className="relative">
                  <FaRupeeSign className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-green" />
                  <input type="number" required className="input pl-12 bg-dark-900/50 border-brand-green/20 text-brand-green font-black text-xl" value={form.pricePerDay} onChange={e => set('pricePerDay', e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="label">Mileage (Optional km/l)</label>
                <input type="number" className="input bg-dark-900/50 border-white/10" value={form.mileage} onChange={e => set('mileage', e.target.value)} />
              </div>
            </div>
          </motion.div>

          <motion.div className="card bg-dark-800/50 backdrop-blur-xl border-white/5 p-8" variants={itemVariants}>
            <label className="label mb-4 uppercase tracking-widest text-[10px]">Asset Description</label>
            <textarea className="input bg-dark-900/50 border-white/10 focus:border-brand-green h-32" value={form.description} onChange={e => set('description', e.target.value)} />
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <div className="flex items-center gap-4 bg-yellow-500/5 border border-yellow-500/20 text-yellow-500 p-6 rounded-2xl shadow-glow-yellow/10">
              <FaExclamationTriangle className="text-2xl flex-shrink-0" />
              <p className="text-xs font-bold uppercase tracking-wider leading-relaxed">
                Critical Note: Modifying technical parameters will trigger an immediate system re-approval cycle by administration.
              </p>
            </div>

            <button type="submit" disabled={submitting} className="btn-cyber w-full py-5 text-sm group">
              {submitting ? (
                <span className="flex items-center justify-center gap-3 italic">
                  SYNCHRONIZING REVISIONS...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-3">
                  SAVE ASSET REVISIONS
                  <FaCheckCircle className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
              )}
            </button>
          </motion.div>
        </form>
      </motion.div>
    </div>
  );
};

export default EditCar;
