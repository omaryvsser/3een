import { useCart } from '../../context/CartContext';
import { ArrowForward } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const CartSummary = () => {
    const { totalItems, totalPrice } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        navigate('/payment');
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Products ({totalItems} items)</span>
                    <span className="font-medium">${totalPrice}</span>
                </div>
                <div className="border-t border-gray-100 dark:border-gray-700 my-2"></div>
                <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white">
                    <span>Total</span>
                    <span>${totalPrice}</span>
                </div>
            </div>

            <button
                onClick={handleCheckout}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-semibold shadow-lg shadow-emerald-200/50 dark:shadow-none transition-all duration-300 flex items-center justify-center gap-2 group"
            >
                Checkout Now!
                <ArrowForward fontSize="small" className="group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-center text-xs text-gray-400 mt-4">
                Shipping calculated at checkout
            </p>
        </div>
    );
};

export default CartSummary;
