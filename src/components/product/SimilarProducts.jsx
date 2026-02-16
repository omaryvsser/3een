import ProductCard from '../common/ProductCard';

const SimilarProducts = ({ products }) => {
    if (!products || products.length === 0) return null;

    return (
        <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white border-l-4 border-emerald-500 pl-4 mb-8">
                Similar Products
            </h2>

            <div className="relative">
                <div className="flex gap-6 overflow-x-auto pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide snap-x snap-mandatory">
                    {products.map((product) => (
                        <div key={product.id} className="snap-start pt-1">
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SimilarProducts;
