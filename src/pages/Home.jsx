import SaleSlider from '../components/home/SaleSlider';
import CategoryGrid from '../components/home/CategoryGrid';
import ProductSection from '../components/home/ProductSection';
import { useProducts } from '../context/ProductsContext';

const Home = () => {
    const { products, loading } = useProducts();

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    const mobilePhones = products.filter(p => p.categorySlug === 'mobile-phones').slice(0, 4);
    const laptops = products.filter(p => p.categorySlug === 'laptops').slice(0, 4);
    const accessories = products.filter(p => p.categorySlug === 'electronics').slice(0, 4); // Using electronics as accessories

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            {/* Sales Slider Section - Full Width on Mobile, Container on Desktop */}
            <div className="container mx-auto px-4 pt-4">
                <SaleSlider />
            </div>

            <div className="container mx-auto px-4 space-y-8 pb-16">
                {/* Categories Section */}
                <CategoryGrid />

                {/* Product Sections */}
                <ProductSection title="Top Mobile Phones" products={mobilePhones} />
                <ProductSection title="Best Laptops" products={laptops} />
                <ProductSection title="New Accessories" products={accessories} />
            </div>
        </div>
    );
};

export default Home;
