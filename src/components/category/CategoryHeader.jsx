const CategoryHeader = ({ title, productCount }) => {
    return (
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-700 rounded-2xl p-6 sm:p-8 mb-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white capitalize mb-2">
                {title}
            </h1>
            <p className="text-emerald-100 text-sm sm:text-base">
                Discover the best deals in {title} • {productCount} products available
            </p>
        </div>
    );
};

export default CategoryHeader;
