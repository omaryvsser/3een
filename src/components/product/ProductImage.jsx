const ProductImage = ({ image, title }) => {
    return (
        <div className="rounded-2xl overflow-hidden bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm relative group h-96 w-full flex items-center justify-center">
            {/* Background blur effect for images with transparent backgrounds */}
            <div className="absolute inset-0 bg-gray-50 dark:bg-gray-700/30"></div>

            <img
                src={image}
                alt={title}
                className="relative h-full w-full object-contain p-8 transition-transform duration-500 group-hover:scale-110"
            />

            {/* Zoom hint (optional) */}
            <div className="absolute bottom-4 right-4 bg-white/80 dark:bg-gray-800/80 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-600 dark:text-gray-300">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607ZM10.5 7.5v6m3-3h-6" />
                </svg>
            </div>
        </div>
    );
};

export default ProductImage;
