import { Add, Remove, DeleteOutline } from '@mui/icons-material';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';

const CartItem = ({ item }) => {
    const { updateQuantity, removeFromCart } = useCart();

    return (
        <div className="flex flex-col sm:flex-row items-center gap-4 p-4 border rounded-xl border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm transition-all hover:shadow-md">
            {/* Image */}
            <Link to={`/product/${item.id}`} className="shrink-0 w-24 h-24 bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden">
                <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-contain p-2"
                />
            </Link>

            {/* Content */}
            <div className="flex-1 w-full sm:w-auto text-center sm:text-left">
                <Link to={`/product/${item.id}`} className="block">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 line-clamp-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                        {item.name}
                    </h3>
                </Link>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{item.category}</p>
                <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                    ${item.price}
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-gray-100 dark:border-gray-700 pt-4 sm:pt-0">
                {/* Quantity Controls */}
                <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900/50">
                    <button
                        onClick={() => updateQuantity(item.id, 'decrease')}
                        className="p-1 px-2 text-gray-500 hover:text-emerald-600 disabled:opacity-50 transition-colors"
                        disabled={item.quantity <= 1}
                    >
                        <Remove fontSize="small" />
                    </button>
                    <span className="w-8 text-center font-medium text-gray-800 dark:text-gray-200">
                        {item.quantity}
                    </span>
                    <button
                        onClick={() => updateQuantity(item.id, 'increase')}
                        className="p-1 px-2 text-gray-500 hover:text-emerald-600 transition-colors"
                    >
                        <Add fontSize="small" />
                    </button>
                </div>

                {/* Remove Button */}
                <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-400 hover:text-red-600 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                    title="Remove from cart"
                >
                    <DeleteOutline />
                </button>
            </div>
        </div>
    );
};

export default CartItem;
