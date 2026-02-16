import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Home as HomeIcon } from '@mui/icons-material';
import CategoryHeader from '../components/category/CategoryHeader';
import CategoryFilters from '../components/category/CategoryFilters';
import ProductGrid from '../components/category/ProductGrid';
import { useProducts } from '../context/ProductsContext';

const Category = () => {
    const { categoryName } = useParams();
    const { products, categories } = useProducts(); // Updated context usage
    const [filters, setFilters] = useState({
        priceRange: [0, 5000],
        sortBy: 'default'
    });

    // Get products for this category
    const categoryProducts = useMemo(() => {
        if (!categoryName) return [];
        return products.filter(p => p.categorySlug === categoryName);
    }, [categoryName, products]);

    // Get category title
    const categoryTitle = useMemo(() => {
        const category = categories.find(c => c.link === categoryName);
        return category ? category.title : (categoryName || 'Today\'s Deals').split('-').join(' ');
    }, [categoryName, categories]);

    // Apply filters
    const filteredProducts = useMemo(() => {
        let result = [...categoryProducts];

        // Price filter
        result = result.filter(
            p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
        );

        // Sort
        switch (filters.sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'most-ordered':
                result.sort((a, b) => (b.orders || 0) - (a.orders || 0));
                break;
            default:
                break;
        }

        return result;
    }, [categoryProducts, filters]);

    const handleFilterChange = (newFilters) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 py-6">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
                    <Link to="/" className="flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                        <HomeIcon fontSize="small" />
                        <span>Home</span>
                    </Link>
                    <span>/</span>
                    <span className="text-gray-800 dark:text-gray-200 capitalize">{categoryTitle}</span>
                </nav>

                {/* Header */}
                <CategoryHeader
                    title={categoryTitle}
                    productCount={categoryProducts.length}
                />

                {/* Filters */}
                <CategoryFilters
                    filters={filters}
                    onFilterChange={handleFilterChange}
                />

                {/* Results Count */}
                <div className="flex items-center justify-between mb-6">
                    <p className="text-gray-600 dark:text-gray-400">
                        Showing <span className="font-semibold text-gray-800 dark:text-gray-200">{filteredProducts.length}</span> of {categoryProducts.length} products
                    </p>
                </div>

                {/* Products Grid */}
                <ProductGrid products={filteredProducts} />
            </div>
        </div>
    );
};

export default Category;
