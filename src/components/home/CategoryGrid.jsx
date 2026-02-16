import { Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductsContext';

const CategoryGrid = () => {
    const { categories } = useProducts();

    return (
        <div className="py-12">
            <h2 className="text-2xl font-bold mb-8 text-gray-800 dark:text-white border-l-4 border-emerald-500 pl-4">
                Shop by Category
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {categories.map((category) => (
                    <Link
                        to={`/category/${category.link}`}
                        key={category.id}
                        className="group relative overflow-hidden rounded-xl aspect-square shadow-md hover:shadow-xl transition-all duration-300"
                    >
                        {/* Background Image */}
                        <img
                            src={category.img}
                            alt={category.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end justify-center p-4">
                            <h3 className="text-white font-semibold text-center text-sm md:text-base group-hover:text-emerald-400 transition-colors duration-300">
                                {category.title}
                            </h3>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default CategoryGrid;
