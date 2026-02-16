import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { allProducts, categoriesData as mockCategories } from '../data/mockData';

const ProductsContext = createContext(undefined);

/**
 * Convert category name to URL-friendly slug
 * Example: "Mobile Phones" -> "mobile-phones"
 */
const generateCategorySlug = (category) => {
    return category.toLowerCase().replace(/\s+/g, '-');
};

export const ProductsProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch products and categories from JSON Server
    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            const [productsRes, categoriesRes] = await Promise.all([
                fetch('http://localhost:3001/products'),
                fetch('http://localhost:3001/categories')
            ]);

            if (!productsRes.ok || !categoriesRes.ok) throw new Error('Failed to fetch data');

            let productsData = await productsRes.json();
            let categoriesData = await categoriesRes.json();

            // Seeding Logic: If data is empty, seed from mockData
            if (productsData.length === 0) {
                console.log('Seeding products to JSON Server...');
                const seedPromises = allProducts.map(product =>
                    fetch('http://localhost:3001/products', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(product)
                    }).then(res => res.json())
                );
                productsData = await Promise.all(seedPromises);
            }

            if (categoriesData.length === 0) {
                console.log('Seeding categories to JSON Server...');
                const seedPromises = mockCategories.map(category =>
                    fetch('http://localhost:3001/categories', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(category)
                    }).then(res => res.json())
                );
                categoriesData = await Promise.all(seedPromises);
            }

            setProducts(productsData);
            setCategories(categoriesData);
            setError(null);
        } catch (err) {
            console.error('Error fetching data:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    // Initial load
    useEffect(() => {
        fetchData();
    }, [fetchData]);

    /**
     * Add a new product to the store
     * @param {Object} productData - Product data without ID
     * @returns {Object} The created product with generated ID
     */
    const addProduct = useCallback(async (productData) => {
        try {
            const newProduct = {
                ...productData,
                categorySlug: generateCategorySlug(productData.category),
                orders: 0,
            };

            const response = await fetch('http://localhost:3001/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newProduct),
            });

            if (!response.ok) throw new Error('Failed to add product');

            const savedProduct = await response.json();
            setProducts(prev => [...prev, savedProduct]);
            return savedProduct;
        } catch (err) {
            console.error('Error adding product:', err);
            return null;
        }
    }, []);

    /**
     * Update an existing product
     * @param {string} id - Product ID to update
     * @param {Object} updates - Fields to update
     * @returns {boolean} Success status
     */
    const updateProduct = useCallback(async (id, updates) => {
        try {
            // First get the current product to merge properly (especially for slugs)
            const currentProduct = products.find(p => p.id === id);
            if (!currentProduct) return false;

            const updatedData = {
                ...updates,
                categorySlug: updates.category
                    ? generateCategorySlug(updates.category)
                    : currentProduct.categorySlug,
            };

            const response = await fetch(`http://localhost:3001/products/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedData),
            });

            if (!response.ok) throw new Error('Failed to update product');

            const savedProduct = await response.json();
            setProducts(prev => prev.map(p => p.id === id ? savedProduct : p));
            return true;
        } catch (err) {
            console.error('Error updating product:', err);
            return false;
        }
    }, [products]);

    /**
     * Delete a product from the store
     * @param {string} id - Product ID to delete
     * @returns {boolean} Success status
     */
    const deleteProduct = useCallback(async (id) => {
        try {
            const response = await fetch(`http://localhost:3001/products/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) throw new Error('Failed to delete product');

            setProducts(prev => prev.filter(product => product.id !== id));
            return true;
        } catch (err) {
            console.error('Error deleting product:', err);
            return false;
        }
    }, []);

    /**
     * Get a single product by ID
     * @param {string} id - Product ID
     * @returns {Object|null} Product or null if not found
     */
    const getProductById = useCallback((id) => {
        return products.find(product => product.id === id) || null;
    }, [products]);

    /**
     * Get list of unique categories from all products
     * @returns {string[]} Array of category names
     */
    const getCategories = useCallback(() => {
        if (categories.length > 0) {
            return categories.map(c => c.title);
        }
        return [...new Set(products.map(p => p.category))].sort();
    }, [products, categories]);

    // Context value with all state and operations
    const value = {
        products,
        categories,
        loading,
        error,
        addProduct,
        updateProduct,
        deleteProduct,
        getProductById,
        getCategories,
        refreshProducts: fetchData
    };

    return (
        <ProductsContext.Provider value={value}>
            {children}
        </ProductsContext.Provider>
    );
};

export const useProducts = () => {
    const context = useContext(ProductsContext);
    if (context === undefined) {
        throw new Error('useProducts must be used within a ProductsProvider');
    }
    return context;
};

export default ProductsContext;
