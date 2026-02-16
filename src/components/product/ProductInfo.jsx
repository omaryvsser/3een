import { Star, StarHalf, StarBorder } from '@mui/icons-material';

const ProductInfo = ({ product }) => {
    // Generate star rating
    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars.push(<Star key={i} className="text-yellow-400 text-sm" fontSize="small" />);
            } else if (i - 0.5 === rating) {
                stars.push(<StarHalf key={i} className="text-yellow-400 text-sm" fontSize="small" />);
            } else {
                stars.push(<StarBorder key={i} className="text-gray-300 dark:text-gray-600 text-sm" fontSize="small" />);
            }
        }
        return stars;
    };

    return (
        <div className="space-y-4">
            {/* Category & Status */}
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
                    {product.category}
                </span>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${product.stock
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                    {product.stock ? 'In Stock' : 'Out of Stock'}
                </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                {product.name}
            </h1>

            {/* Price & Rating */}
            <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${product.price}
                </span>
                <div className="h-6 w-px bg-gray-200 dark:bg-gray-700"></div>
                <div className="flex items-center gap-1">
                    <div className="flex">
                        {renderStars(product.rating || 0)}
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                        ({product.reviews} reviews)
                    </span>
                </div>
            </div>

            {/* Description */}
            <div className="prose dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {product.description}
                </p>
            </div>
        </div>
    );
};

export default ProductInfo;
