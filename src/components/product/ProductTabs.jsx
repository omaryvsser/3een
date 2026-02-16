import { useState } from 'react';

const ProductTabs = ({ product }) => {
    const [activeTab, setActiveTab] = useState('description');

    const tabs = [
        { id: 'description', label: 'Description' },
        { id: 'specs', label: 'Specifications' },
        { id: 'reviews', label: 'Reviews' }
    ];

    return (
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            {/* Tab Headers */}
            <div className="flex border-b border-gray-100 dark:border-gray-700 overflow-x-auto">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-8 py-4 text-sm font-semibold whitespace-nowrap transition-colors relative ${activeTab === tab.id
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                            }`}
                    >
                        {tab.label}
                        {activeTab === tab.id && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 dark:bg-emerald-400"></div>
                        )}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="p-6 min-h-[200px]">
                {activeTab === 'description' && (
                    <div className="prose dark:prose-invert max-w-none animate-fade-in">
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                            {product.description}
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mt-4">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </div>
                )}

                {activeTab === 'specs' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
                        {product.specs ? (
                            Object.entries(product.specs).map(([key, value]) => (
                                <div key={key} className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                    <span className="text-gray-500 dark:text-gray-400 font-medium">{key}</span>
                                    <span className="text-gray-900 dark:text-white">{value}</span>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500">No specifications available.</p>
                        )}
                    </div>
                )}

                {activeTab === 'reviews' && (
                    <div className="animate-fade-in text-center py-8">
                        <div className="inline-block p-4 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 mb-4">
                            <span className="text-2xl font-bold">{product.rating}</span>
                            <span className="text-sm">/5</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300">
                            Based on {product.reviews} reviews
                        </p>
                        <button className="mt-4 text-emerald-600 dark:text-emerald-400 hover:underline text-sm font-medium">
                            Write a Review
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductTabs;
