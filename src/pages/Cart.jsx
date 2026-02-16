import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { DeleteOutline, Home } from '@mui/icons-material';

// Components
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import EmptyCart from '../components/cart/EmptyCart';

const Cart = () => {
    const { cart, clearCart, totalItems } = useCart();

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-8 pb-16 transition-colors duration-300">
                <div className="container mx-auto px-4">
                    <EmptyCart />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-8 pb-20 transition-colors duration-300">
            <div className="container mx-auto px-4">

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Shopping Cart</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            You have {totalItems} items in your cart
                        </p>
                    </div>
                    <button
                        onClick={clearCart}
                        className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                        <DeleteOutline fontSize="small" />
                        Clear Cart
                    </button>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left: Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cart.map((item) => (
                            <CartItem key={item.id} item={item} />
                        ))}
                    </div>

                    {/* Right: Summary */}
                    <div className="lg:col-span-1">
                        <CartSummary />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Cart;
