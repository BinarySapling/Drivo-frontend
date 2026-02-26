import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCar, FaGasPump, FaCogs, FaChair, FaRupeeSign, FaCity, FaImage, FaTrash, FaCheckCircle, FaArrowLeft } from 'react-icons/fa';
import { carService } from '../services';
import toast from 'react-hot-toast';

const FUEL_TYPES = ['PETROL', 'DIESEL', 'ELECTRIC', 'HYBRID', 'CNG'];
const TRANSMISSIONS = ['MANUAL', 'AUTOMATIC'];
const FEATURES_LIST = ['AC', 'GPS', 'Bluetooth', 'Sunroof', 'Backup Camera', 'USB Charger', 'Child Seat', 'Pet Friendly'];

const AddCar = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    brand: '', model: '', year: new Date().getFullYear(), fuelType: 'PETROL',
    transmission: 'MANUAL', seats: 5, pricePerDay: '', city: '',
    mileage: '', description: '', features: []
  });
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [submitting, setSubmitting] = useState(false);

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

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    setImages(prev => [...prev, ...files]);
    setPreviews(prev => [...prev, ...files.map(f => URL.createObjectURL(f))]);
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const toggleFeature = (feat) => {
    setForm(f => ({ ...f, features: f.features.includes(feat) ? f.features.filter(x => x !== feat) : [...f.features, feat] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) { toast.error('Please upload at least one image'); return; }
    try {
      setSubmitting(true);
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (k === 'features') v.forEach(f => fd.append('features[]', f));
        else fd.append(k, v);
      });
      images.forEach(img => fd.append('images', img));
      await carService.createCar(fd);
      toast.success('Car listed! Awaiting admin approval.');
      navigate('/my-cars');
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 py-12 px-4 selection:bg-brand-green selection:text-dark-900">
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
          Back to Garage
        </motion.button>

        <motion.div className="mb-12" variants={itemVariants}>
          <h1 className="text-xs font-black text-brand-green uppercase tracking-[0.4em] mb-4">Partner Portal</h1>
          <h2 className="text-5xl font-black text-white tracking-tight uppercase">LIST YOUR ASSET<span className="text-brand-green">.</span></h2>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section: Identity */}
          <motion.div className="card bg-dark-800/50 backdrop-blur-xl border-white/5 p-8" variants={itemVariants}>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded-lg bg-brand-green/10 flex items-center justify-center border border-brand-green/20">
                <FaCar className="text-brand-green" />
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-tighter">Automobile Identity</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="label">Brand House</label>
                <input required className="input bg-dark-900/50 border-white/10 focus:border-brand-green transition-all" value={form.brand} onChange={e => set('brand', e.target.value)} placeholder="e.g. BMW" />
              </div>
              <div className="space-y-2">
                <label className="label">Model Variant</label>
                <input required className="input bg-dark-900/50 border-white/10 focus:border-brand-green transition-all" value={form.model} onChange={e => set('model', e.target.value)} placeholder="e.g. M4 Competition" />
              </div>
              <div className="space-y-2">
                <label className="label">Production Year</label>
                <input type="number" required min={1980} max={new Date().getFullYear() + 1} className="input bg-dark-900/50 border-white/10" value={form.year} onChange={e => set('year', e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="label">Operational City</label>
                <div className="relative">
                  <FaCity className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                  <input required className="input pl-12 bg-dark-900/50 border-white/10" value={form.city} onChange={e => set('city', e.target.value)} placeholder="e.g. Dubai" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Section: Engineering */}
          <motion.div className="card bg-dark-800/50 backdrop-blur-xl border-white/5 p-8" variants={itemVariants}>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                <FaCogs className="text-cyan-500" />
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-tighter">Engineering & Specs</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="label">Fuel Source</label>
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
                <label className="label">Cabin Capacity</label>
                <div className="relative">
                  <FaChair className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                  <input type="number" required min={2} max={12} className="input pl-12 bg-dark-900/50 border-white/10" value={form.seats} onChange={e => set('seats', e.target.value)} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="space-y-2">
                <label className="label">Revenue / Day (₹)</label>
                <div className="relative">
                  <FaRupeeSign className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-green" />
                  <input type="number" required min={100} className="input pl-12 bg-dark-900/50 border-brand-green/20 focus:border-brand-green text-brand-green font-black text-xl" value={form.pricePerDay} onChange={e => set('pricePerDay', e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="label">Mileage (Optional km/l)</label>
                <input type="number" className="input bg-dark-900/50 border-white/10" value={form.mileage} onChange={e => set('mileage', e.target.value)} />
              </div>
            </div>
          </motion.div>

          {/* Section: Features & Media */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div className="card bg-dark-800/50 backdrop-blur-xl border-white/5 p-8" variants={itemVariants}>
              <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-6">Premium Features</h3>
              <div className="flex flex-wrap gap-2">
                {FEATURES_LIST.map(feat => (
                  <button type="button" key={feat} onClick={() => toggleFeature(feat)}
                    className={`text-[10px] font-bold px-4 py-2 rounded-lg border uppercase tracking-widest transition-all duration-300 ${form.features.includes(feat) ? 'bg-brand-green text-dark-900 border-brand-green shadow-[0_0_15px_rgba(0,255,136,0.3)]' : 'border-white/10 text-gray-500 hover:border-white/30'}`}>
                    {feat}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div className="card bg-dark-800/50 backdrop-blur-xl border-white/5 p-8" variants={itemVariants}>
              <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-6">Gallery (Required)</h3>
              <div className="relative group">
                <input type="file" accept="image/*" multiple onChange={handleImages} className="hidden" id="car-images" />
                <label htmlFor="car-images" className="flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-2xl p-8 hover:border-brand-green/40 hover:bg-brand-green/5 transition-all cursor-pointer group">
                  <FaImage className="text-3xl text-gray-600 group-hover:text-brand-green mb-4 transition-colors" />
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Push Visuals</span>
                </label>
              </div>

              <div className="grid grid-cols-4 gap-3 mt-6">
                <AnimatePresence>
                  {previews.map((p, i) => (
                    <motion.div
                      key={p}
                      className="relative h-16 rounded-lg overflow-hidden border border-white/10 group"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                    >
                      <img src={p} alt="" className="w-full h-full object-cover" />
                      <button type="button" onClick={() => removeImage(i)} className="absolute inset-0 bg-red-500/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <FaTrash className="text-white text-xs" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          <motion.div className="card bg-dark-800/50 backdrop-blur-xl border-white/5 p-8" variants={itemVariants}>
            <label className="label mb-4">Master Description</label>
            <textarea className="input bg-dark-900/50 border-white/10 focus:border-brand-green h-32" placeholder="Tell the story of this vehicle…" value={form.description} onChange={e => set('description', e.target.value)} />
          </motion.div>

          <motion.div variants={itemVariants} className="pt-8">
            <button type="submit" disabled={submitting} className="btn-cyber w-full py-5 text-sm group">
              {submitting ? (
                <span className="flex items-center justify-center gap-3">
                  <div className="w-4 h-4 border-2 border-dark-900 border-t-transparent rounded-full animate-spin" />
                  SYNCHRONIZING...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-3">
                  LIST VEHICLE NOW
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

export default AddCar;
