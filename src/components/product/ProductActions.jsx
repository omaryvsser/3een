import { useState } from 'react';
import { ShoppingCart, FlashOn, Add, Remove, FavoriteBorder } from '@mui/icons-material';
import { useCart } from '../../context/CartContext';

const ProductActions = ({ product }) => {
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    const handleIncrement = () => setQuantity(prev => prev + 1);
    const handleDecrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

    const handleAddToCart = () => {
        addToCart(product, quantity);
        // Optional: Add visual feedback here if toast system existed
    };

    return (
        <div className="space-y-6 py-6 border-t border-b border-gray-100 dark:border-gray-700">
            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
                <span className="text-gray-700 dark:text-gray-300 font-medium">Quantity:</span>
                <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                    <button
                        onClick={handleDecrement}
                        className="p-2 text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 disabled:opacity-50"
                        disabled={quantity <= 1}
                    >
                        <Remove fontSize="small" />
                    </button>
                    <span className="w-12 text-center font-semibold text-gray-900 dark:text-white">
                        {quantity}
                    </span>
                    <button
                        onClick={handleIncrement}
                        className="p-2 text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                        <Add fontSize="small" />
                    </button>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
                <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-6 rounded-lg font-semibold shadow-lg shadow-emerald-200/50 dark:shadow-none transition-all duration-300 flex items-center justify-center gap-2"
                >
                    <ShoppingCart />
                    Add to Cart
                </button>
                <button className="flex-1 border-2 border-emerald-600 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2">
                    <FlashOn />
                    Buy Now
                </button>
                <button className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-500 hover:text-red-500 hover:border-red-200 dark:hover:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
                    <FavoriteBorder />
                </button>
            </div>
        </div>
    );
};

export default ProductActions;
