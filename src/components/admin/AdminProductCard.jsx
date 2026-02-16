/**
 * AdminProductCard Component - Displays a product with admin actions
 * 
 * Shows product image, name, price, and category with Edit/Delete buttons.
 * Designed for the admin products grid layout.
 * 
 * Props:
 * - product: Object - Product data to display
 * - onEdit: function(product) - Called when Edit is clicked
 * - onDelete: function(product) - Called when Delete is clicked
 */

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const AdminProductCard = ({ product, onEdit, onDelete }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden
                        border border-gray-200 dark:border-gray-700
                        hover:shadow-xl transition-all duration-300
                        group">
            {/* Product Image */}
            <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
                <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                        // Fallback for broken images
                        e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                    }}
                />
                {/* Category Badge */}
                <span className="absolute top-2 left-2 px-2 py-1 text-xs font-medium
                                 bg-gray-900/70 text-white rounded-md backdrop-blur-sm">
                    {product.category}
                </span>
            </div>

            {/* Product Info */}
            <div className="p-4">
                {/* Name */}
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg truncate"
                    title={product.name}>
                    {product.name}
                </h3>

                {/* Price */}
                <p className="text-yellow-500 font-bold text-xl mt-1">
                    ${product.price?.toFixed(2)}
                </p>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-4">
                    <button
                        onClick={() => onEdit(product)}
                        className="flex-1 flex items-center justify-center gap-1.5 
                                   px-3 py-2 rounded-lg
                                   bg-blue-500 hover:bg-blue-600 
                                   text-white font-medium text-sm
                                   transition-colors"
                        aria-label={`Edit ${product.name}`}
                    >
                        <EditIcon fontSize="small" />
                        Edit
                    </button>
                    <button
                        onClick={() => onDelete(product)}
                        className="flex-1 flex items-center justify-center gap-1.5 
                                   px-3 py-2 rounded-lg
                                   bg-red-500 hover:bg-red-600 
                                   text-white font-medium text-sm
                                   transition-colors"
                        aria-label={`Delete ${product.name}`}
                    >
                        <DeleteIcon fontSize="small" />
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminProductCard;
