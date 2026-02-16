/**
 * ProductForm Component - Form for Add/Edit product operations
 * 
 * Uses react-hook-form for form handling and validation.
 * 
 * Features:
 * - Supports both Add (product=null) and Edit (product={...}) modes
 * - Form validation with error messages
 * - Category select with existing categories + custom option
 * 
 * Props:
 * - product: Object|null - Product to edit, or null for new product
 * - onSubmit: function(data) - Called with form data on valid submission
 * - onCancel: function - Called when cancel is clicked
 * - categories: string[] - List of existing categories for select
 */

import { useForm } from 'react-hook-form';
import { useEffect } from 'react';

const ProductForm = ({ product, onSubmit, onCancel, categories = [] }) => {
    // Initialize react-hook-form with default values
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            name: product?.name || '',
            price: product?.price || '',
            category: product?.category || '',
            img: product?.img || '',
            description: product?.description || '',
        },
    });

    // Reset form when product changes (switching between add/edit)
    useEffect(() => {
        reset({
            name: product?.name || '',
            price: product?.price || '',
            category: product?.category || '',
            img: product?.img || '',
            description: product?.description || '',
        });
    }, [product, reset]);

    // Handle form submission
    const handleFormSubmit = (data) => {
        // Convert price to number
        const formattedData = {
            ...data,
            price: parseFloat(data.price),
        };
        onSubmit(formattedData);
    };

    // Common input styles
    const inputClasses = `
        w-full px-4 py-2.5 rounded-lg border
        bg-white dark:bg-gray-700 
        text-gray-900 dark:text-white
        border-gray-300 dark:border-gray-600
        focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500
        outline-none transition-colors
    `;

    const labelClasses = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";
    const errorClasses = "text-red-500 text-sm mt-1";

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
            {/* Product Name */}
            <div>
                <label htmlFor="name" className={labelClasses}>
                    Product Name *
                </label>
                <input
                    id="name"
                    type="text"
                    placeholder="Enter product name"
                    className={`${inputClasses} ${errors.name ? 'border-red-500' : ''}`}
                    {...register('name', {
                        required: 'Product name is required',
                        minLength: {
                            value: 2,
                            message: 'Name must be at least 2 characters',
                        },
                    })}
                />
                {errors.name && <p className={errorClasses}>{errors.name.message}</p>}
            </div>

            {/* Price */}
            <div>
                <label htmlFor="price" className={labelClasses}>
                    Price ($) *
                </label>
                <input
                    id="price"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    className={`${inputClasses} ${errors.price ? 'border-red-500' : ''}`}
                    {...register('price', {
                        required: 'Price is required',
                        min: {
                            value: 0.01,
                            message: 'Price must be greater than 0',
                        },
                        valueAsNumber: false, // Keep as string for validation
                    })}
                />
                {errors.price && <p className={errorClasses}>{errors.price.message}</p>}
            </div>

            {/* Category */}
            <div>
                <label htmlFor="category" className={labelClasses}>
                    Category *
                </label>
                <select
                    id="category"
                    className={`${inputClasses} ${errors.category ? 'border-red-500' : ''}`}
                    {...register('category', {
                        required: 'Category is required',
                    })}
                >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>
                {errors.category && <p className={errorClasses}>{errors.category.message}</p>}
            </div>

            {/* Image URL */}
            <div>
                <label htmlFor="img" className={labelClasses}>
                    Image URL *
                </label>
                <input
                    id="img"
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    className={`${inputClasses} ${errors.img ? 'border-red-500' : ''}`}
                    {...register('img', {
                        required: 'Image URL is required',
                        pattern: {
                            value: /^https?:\/\/.+/i,
                            message: 'Please enter a valid URL',
                        },
                    })}
                />
                {errors.img && <p className={errorClasses}>{errors.img.message}</p>}
            </div>

            {/* Description */}
            <div>
                <label htmlFor="description" className={labelClasses}>
                    Description *
                </label>
                <textarea
                    id="description"
                    rows={3}
                    placeholder="Enter product description..."
                    className={`${inputClasses} resize-none ${errors.description ? 'border-red-500' : ''}`}
                    {...register('description', {
                        required: 'Description is required',
                        minLength: {
                            value: 10,
                            message: 'Description must be at least 10 characters',
                        },
                    })}
                />
                {errors.description && <p className={errorClasses}>{errors.description.message}</p>}
            </div>

            {/* Form Actions */}
            <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                    type="button"
                    onClick={onCancel}
                    className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600
                               text-gray-700 dark:text-gray-300 
                               hover:bg-gray-100 dark:hover:bg-gray-700
                               transition-colors font-medium"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 px-4 py-2.5 rounded-lg
                               bg-yellow-500 hover:bg-yellow-600
                               text-gray-900 font-semibold
                               transition-colors
                               disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? 'Saving...' : product ? 'Update Product' : 'Add Product'}
                </button>
            </div>
        </form>
    );
};

export default ProductForm;
