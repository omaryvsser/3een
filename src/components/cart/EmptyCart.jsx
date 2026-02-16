import { Link } from 'react-router-dom';
import { ShoppingCartOutlined, ArrowBack } from '@mui/icons-material';

const EmptyCart = () => {
    return (
        <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-8">
            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-full mb-6 animate-bounce-slow">
                <ShoppingCartOutlined className="text-gray-400 text-6xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                Your cart is empty
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md">
                Looks like you haven't added anything to your cart yet. Explore our products and find something you love.
            </p>
            <Link
                to="/"
                className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200/50 dark:shadow-none flex items-center gap-2"
            >
                <ArrowBack fontSize="small" />
                Continue Shopping
            </Link>
        </div>
    );
};

export default EmptyCart;
