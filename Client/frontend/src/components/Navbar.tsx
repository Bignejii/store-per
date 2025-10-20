import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { BsCart3 } from 'react-icons/bs';
import { useAdmin } from '../contexts/AdminContext';
import type { RootState } from '../store';

const Navbar = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const itemCount = cartItems.length;
  const { admin, logout } = useAdmin();

  return (
    <nav className="bg-gradient-to-br from-slate-800 to-slate-900 shadow-lg relative border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Store Name */}
          <Link to="/" className="text-xl font-bold bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent hover:from-amber-200 hover:to-yellow-300 transition-all duration-300">
            Perfume Store
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-slate-300 hover:text-amber-300 transition-colors duration-200 font-medium">
              Home
            </Link>
            <Link to="/products" className="text-slate-300 hover:text-amber-300 transition-colors duration-200 font-medium">
              Products
            </Link>

            {/* Admin Section */}
            {admin ? (
              <div className="flex items-center space-x-4">
                <Link 
                  to="/admin/dashboard" 
                  className="text-amber-400 hover:text-amber-300 font-medium transition-colors duration-200"
                >
                  Admin Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="text-slate-300 hover:text-amber-300 transition-colors duration-200"
                >
                  Logout
                </button>
                <span className="text-sm text-slate-400">
                  Welcome, {admin.username}
                </span>
              </div>
            ) : (
              <Link 
                to="/admin/login" 
                className="text-amber-400 hover:text-amber-300 font-medium transition-colors duration-200"
              >
                Admin Login
              </Link>
            )}

            {/* Shopping Cart */}
            <Link to="/cart" className="relative p-2 text-slate-300 hover:text-amber-300 transition-colors duration-200">
              <BsCart3 className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center shadow-lg">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button and cart */}
          <div className="md:hidden flex items-center space-x-4">
            {/* Mobile Admin Link */}
            {admin ? (
              <Link 
                to="/admin/dashboard" 
                className="text-amber-400 hover:text-amber-300 text-sm font-medium transition-colors duration-200"
              >
                Admin
              </Link>
            ) : (
              <Link 
                to="/admin/login" 
                className="text-amber-400 hover:text-amber-300 text-sm font-medium transition-colors duration-200"
              >
                Admin
              </Link>
            )}

            {/* Mobile Cart */}
            <Link to="/cart" className="relative p-2 text-slate-300 hover:text-amber-300 transition-colors duration-200">
              <BsCart3 className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center shadow-lg">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;