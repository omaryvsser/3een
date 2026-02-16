import { useCart } from '../../context/CartContext';
import { ShoppingBag, LocalShipping } from '@mui/icons-material';

const SHIPPING_COST = 60; // Fixed shipping in EGP

const OrderSummary = () => {
    const { cart, totalPrice } = useCart();
    const subtotal = totalPrice + SHIPPING_COST;

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                <ShoppingBag className="text-emerald-600" />
                Order Summary
            </h2>

            {/* Cart Items Preview */}
            <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">
                {cart.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 text-sm">
                        <img
                            src={item.img}
                            alt={item.name}
                            className="w-12 h-12 object-contain bg-gray-50 dark:bg-gray-700 rounded-lg p-1"
                        />
                        <div className="flex-1 min-w-0">
                            <p className="text-gray-800 dark:text-gray-200 truncate font-medium">{item.name}</p>
                            <p className="text-gray-500 dark:text-gray-400">x{item.quantity}</p>
                        </div>
                        <span className="text-gray-700 dark:text-gray-300 font-medium">${item.price * item.quantity}</span>
                    </div>
                ))}
            </div>

            {/* Price Breakdown */}
            <div className="border-t border-gray-100 dark:border-gray-700 pt-4 space-y-3">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Products Total</span>
                    <span className="font-medium">${totalPrice}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                        <LocalShipping fontSize="small" />
                        Shipping
                    </span>
                    <span className="font-medium">{SHIPPING_COST} EGP</span>
                </div>
                <div className="border-t border-gray-100 dark:border-gray-700 pt-3"></div>
                <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-white">
                    <span>Subtotal</span>
                    <span className="text-emerald-600 dark:text-emerald-400">${subtotal} (incl. shipping)</span>
                </div>
            </div>
        </div>
    );
};

export default OrderSummary;
