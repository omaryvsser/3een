import { useState } from 'react';
import { FilterList, ExpandMore, ExpandLess } from '@mui/icons-material';

const CategoryFilters = ({ onFilterChange, filters }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [priceRange, setPriceRange] = useState(filters?.priceRange || [0, 5000]);
    const [sortBy, setSortBy] = useState(filters?.sortBy || 'default');

    const handlePriceChange = (value, index) => {
        const newRange = [...priceRange];
        newRange[index] = Number(value);
        setPriceRange(newRange);
        onFilterChange({ priceRange: newRange, sortBy });
    };

    const handleSortChange = (value) => {
        setSortBy(value);
        onFilterChange({ priceRange, sortBy: value });
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 mb-6">
            {/* Mobile Toggle */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 md:hidden"
            >
                <div className="flex items-center gap-2 text-gray-700 dark:text-gray-200">
                    <FilterList />
                    <span className="font-semibold">Filters</span>
                </div>
                {isOpen ? <ExpandLess /> : <ExpandMore />}
            </button>

            {/* Filter Content */}
            <div className={`${isOpen ? 'block' : 'hidden'} md:block p-4 border-t border-gray-100 dark:border-gray-700 md:border-t-0`}>
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                    {/* Price Range */}
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Price Range
                        </label>
                        <div className="flex items-center gap-3">
                            <div className="relative flex-1">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                                <input
                                    type="number"
                                    min="0"
                                    max="10000"
                                    value={priceRange[0]}
                                    onChange={(e) => handlePriceChange(e.target.value, 0)}
                                    className="w-full pl-7 pr-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    placeholder="Min"
                                />
                            </div>
                            <span className="text-gray-400">—</span>
                            <div className="relative flex-1">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                                <input
                                    type="number"
                                    min="0"
                                    max="10000"
                                    value={priceRange[1]}
                                    onChange={(e) => handlePriceChange(e.target.value, 1)}
                                    className="w-full pl-7 pr-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                    placeholder="Max"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Sort By */}
                    <div className="md:w-56">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Sort By
                        </label>
                        <select
                            value={sortBy}
                            onChange={(e) => handleSortChange(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        >
                            <option value="default">Default</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="most-ordered">Most Ordered</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CategoryFilters;
