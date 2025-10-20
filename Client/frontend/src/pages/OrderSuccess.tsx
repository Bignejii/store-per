import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BsCheckCircleFill } from 'react-icons/bs';

const OrderSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to home if accessed directly without order
    if (!localStorage.getItem('lastOrder')) {
      navigate('/');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-6 sm:p-8 rounded-lg shadow-md text-center">
        <BsCheckCircleFill className="mx-auto text-5xl sm:text-6xl text-green-500 mb-6" />
        
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
          Order Placed Successfully!
        </h1>
        
        <p className="text-sm sm:text-base text-gray-600 mb-8">
          Thank you for your purchase. Your order has been confirmed and will be processed soon.
        </p>

        <div className="space-y-4">
          <Link 
            to="/products" 
            className="block w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium"
          >
            Continue Shopping
          </Link>
          
          <Link 
            to="/" 
            className="block w-full text-gray-600 hover:text-gray-800 transition-colors py-2"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;