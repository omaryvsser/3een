import { FavoriteBorder, ShoppingCart, Visibility, FlashOn } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    const handleActionClick = (e, action) => {
        e.preventDefault();
        e.stopPropagation();

        if (action === 'Buy It Now') {
            addToCart(product);
            navigate('/payment');
        } else if (action === 'Add to Cart') {
            addToCart(product);
        } else {
            console.log(`${action} clicked for ${product.name}`);
        }
    };

    return (
        <Link
            to={`/product/${product.id}`}
            className="group relative bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden min-w-[200px] sm:min-w-[240px] border border-gray-100 dark:border-gray-700 block flex flex-col h-full"
        >
            {/* Image Container */}
            <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Hover Actions Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <IconButton
                        className="!bg-white hover:!bg-gray-100 !text-gray-800 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                        size="small"
                        onClick={(e) => handleActionClick(e, 'Add to Cart')}
                        title="Add to Cart"
                    >
                        <ShoppingCart fontSize="small" />
                    </IconButton>
                    <IconButton
                        className="!bg-white hover:!bg-gray-100 !text-gray-800 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75"
                        size="small"
                        onClick={(e) => handleActionClick(e, 'View Details')}
                        title="View Details"
                    >
                        <Visibility fontSize="small" />
                    </IconButton>
                    <IconButton
                        className="!bg-white hover:!bg-gray-100 !text-gray-800 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-150"
                        size="small"
                        onClick={(e) => handleActionClick(e, 'Wishlist')}
                        title="Add to Wishlist"
                    >
                        <FavoriteBorder fontSize="small" />
                    </IconButton>
                </div>
            </div>

            {/* Product Info */}
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 truncate">
                    {product.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{product.category}</p>

                <div className="flex items-center justify-between mt-auto mb-3">
                    <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                        ${product.price}
                    </span>
                </div>

                <button
                    onClick={(e) => handleActionClick(e, 'Buy It Now')}
                    className="w-full flex items-center justify-center gap-2 bg-[#FFD700] hover:bg-yellow-400 text-gray-900 font-bold py-2 px-4 rounded-lg transition-colors shadow-sm"
                >
                    <FlashOn fontSize="small" />
                    Buy It Now
                </button>
            </div>
        </Link>
    );
};

export default ProductCard;
