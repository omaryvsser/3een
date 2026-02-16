import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Home as HomeIcon, ArrowBack } from '@mui/icons-material';
import { useProducts } from '../context/ProductsContext';

// Components
import ProductImage from '../components/product/ProductImage';
import ProductInfo from '../components/product/ProductInfo';
import ProductActions from '../components/product/ProductActions';
import ProductTabs from '../components/product/ProductTabs';
import SimilarProducts from '../components/product/SimilarProducts';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getProductById, products } = useProducts();

    // Get product data
    const product = getProductById(id);
    const similarProducts = product
        ? products.filter(p => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 8)
        : [];

    // Scroll to top when ID changes
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    // 404 State
    if (!product) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 text-center">
                <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-full mb-4">
                    <ArrowBack className="text-gray-400 text-4xl" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Product Not Found</h2>
                <p className="text-gray-500 dark:text-gray-400 mb-6">The product you are looking for does not exist or has been removed.</p>
                <button
                    onClick={() => navigate('/')}
                    className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                >
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div className="container mx-auto px-4 py-6">

                {/* 1️⃣ Breadcrumb Navigation */}
                <nav className="flex items-center flex-wrap gap-2 text-sm text-gray-500 dark:text-gray-400 mb-8 overflow-hidden">
                    <Link to="/" className="flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                        <HomeIcon fontSize="small" />
                        <span>Home</span>
                    </Link>
                    <span>/</span>
                    <Link
                        to={`/category/${product.categorySlug}`}
                        className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                    >
                        {product.category}
                    </Link>
                    <span>/</span>
                    <span className="text-gray-800 dark:text-gray-200 font-medium truncate max-w-[200px] sm:max-w-none">
                        {product.name}
                    </span>
                </nav>

                {/* 2️⃣ Main Product Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

                    {/* Left: Image */}
                    <div>
                        <ProductImage image={product.img} title={product.name} />
                    </div>

                    {/* Right: Info & Actions */}
                    <div>
                        <ProductInfo product={product} />
                        <div className="mt-8">
                            <ProductActions product={product} />
                        </div>
                    </div>
                </div>

                {/* 3️⃣ Product Information Tabs */}
                <ProductTabs product={product} />

                {/* 4️⃣ Similar Products Section */}
                <SimilarProducts products={similarProducts} />

            </div>
        </div>
    );
};

export default ProductDetails;
