import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { FaCar, FaBook, FaUser, FaCrown } from 'react-icons/fa';

const Dashboard = () => {
  const { user, isAdmin, isRenter } = useAuth();

  return (
    <div className="min-h-screen bg-dark-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h1 className="text-xs font-black text-brand-green uppercase tracking-[0.3em] mb-3">Member Dashboard</h1>
            <h2 className="text-4xl font-black text-white tracking-tight uppercase">WELCOME, {user?.name?.split(' ')[0]}<span className="text-brand-green">.</span></h2>
          </div>
          <div className="text-right">
            <span className="bg-brand-green/10 border border-brand-green/20 text-brand-green px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
              {user?.role} ACCESS
              {user?.role === 'RENTER' && (
                <span className={`ml-2 ${user?.isVerified ? 'text-brand-green' : 'text-yellow-500'}`}>
                  • {user?.isVerified ? 'VERIFIED' : 'PENDING'}
                </span>
              )}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Browse Cars */}
          <Link to="/cars" className="card group hover:bg-white/5 transition-all duration-500">
            <div className="flex items-center space-x-5">
              <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center border border-brand-green/20 group-hover:scale-110 transition-transform duration-500">
                <FaCar className="text-2xl text-brand-green" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-tight">Browse Fleet</h3>
                <p className="text-gray-500 text-xs font-medium">Find your next drive</p>
              </div>
            </div>
          </Link>

          {/* My Bookings */}
          <Link to="/my-bookings" className="card group hover:bg-white/5 transition-all duration-500">
            <div className="flex items-center space-x-5">
              <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center border border-brand-green/20 group-hover:scale-110 transition-transform duration-500">
                <FaBook className="text-2xl text-brand-green" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-tight">Reservations</h3>
                <p className="text-gray-500 text-xs font-medium">View your history</p>
              </div>
            </div>
          </Link>

          {/* Profile */}
          <Link to="/profile" className="card group hover:bg-white/5 transition-all duration-500">
            <div className="flex items-center space-x-5">
              <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center border border-brand-green/20 group-hover:scale-110 transition-transform duration-500">
                <FaUser className="text-2xl text-brand-green" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white uppercase tracking-tight">Profile Settings</h3>
                <p className="text-gray-500 text-xs font-medium">Account management</p>
              </div>
            </div>
          </Link>

          {/* Renter: My Cars */}
          {isRenter && (
            <Link to="/my-cars" className="card hover:shadow-lg transition">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FaCar className="text-2xl text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">My Cars</h3>
                  <p className="text-gray-600 text-sm">Manage your listings</p>
                </div>
              </div>
            </Link>
          )}

          {/* Renter: Add Car */}
          {isRenter && user?.isVerified && (
            <Link to="/add-car" className="card hover:shadow-lg transition">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <FaCar className="text-2xl text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Add New Car</h3>
                  <p className="text-gray-600 text-sm">List a new vehicle</p>
                </div>
              </div>
            </Link>
          )}

          {/* Renter: Bookings */}
          {isRenter && (
            <Link to="/renter-bookings" className="card hover:shadow-lg transition">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <FaBook className="text-2xl text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Car Bookings</h3>
                  <p className="text-gray-600 text-sm">Manage car bookings</p>
                </div>
              </div>
            </Link>
          )}

          {/* Admin Dashboard */}
          {isAdmin && (
            <Link to="/admin" className="card group hover:bg-red-500/10 transition-all duration-500 border-red-500/10">
              <div className="flex items-center space-x-5">
                <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center border border-red-500/20 group-hover:scale-110 transition-transform duration-500">
                  <FaCrown className="text-2xl text-red-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white uppercase tracking-tight">Terminal Control</h3>
                  <p className="text-red-500/60 text-xs font-medium">Platform Management</p>
                </div>
              </div>
            </Link>
          )}
        </div>

        {/* Notifications/Alerts */}
        {user?.role === 'RENTER' && !user?.isVerified && (
          <div className="mt-12 bg-yellow-400/5 border border-yellow-400/10 rounded-2xl p-8 text-center backdrop-blur-md">
            <h3 className="text-sm font-black text-yellow-500 uppercase tracking-[0.2em] mb-3">
              Verification Required
            </h3>
            <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
              Your renter profile is under review. You'll receive full clearance to list vehicles once the administrative audit is complete.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
