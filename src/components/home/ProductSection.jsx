import ProductCard from '../common/ProductCard';

const ProductSection = ({ title, products }) => {
    return (
        <div className="py-8">
            <div className="flex items-center justify-between mb-6 px-4">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white border-l-4 border-emerald-500 pl-4">
                    {title}
                </h2>
                <button className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm hover:underline">
                    View All
                </button>
            </div>

            <div className="relative">
                <div className="flex gap-6 overflow-x-auto pb-6 px-4 scrollbar-hide snap-x snap-mandatory">
                    {products.map((product) => (
                        <div key={product.id} className="snap-start">
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>

                {/* Optional: Add gradient fade indicators on sides if needed, 
            but for now kept clean as requested */}
            </div>
        </div>
    );
};

export default ProductSection;
