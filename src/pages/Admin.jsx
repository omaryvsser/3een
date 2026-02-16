/**
 * Admin Products Page - Product management dashboard
 * 
 * Features:
 * - Grid display of all products
 * - Add new product button
 * - Edit/Delete actions on each product card
 * - Modal dialogs for CRUD operations
 * 
 * State Management:
 * - Uses ProductsContext for product data
 * - Local state for modal visibility and selected product
 */

import { useState, useMemo } from 'react';
import { useProducts } from '../context/ProductsContext';

// Components
import Modal from '../components/common/Modal';
import ProductForm from '../components/admin/ProductForm';
import AdminProductCard from '../components/admin/AdminProductCard';
import DeleteConfirmModal from '../components/admin/DeleteConfirmModal';
import AdminDashboard from '../components/admin/AdminDashboard';
import AdminOrders from '../components/admin/AdminOrders';

// Icons
import AddIcon from '@mui/icons-material/Add';
import InventoryIcon from '@mui/icons-material/Inventory';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';

const Admin = () => {
    // Tab State
    const [activeTab, setActiveTab] = useState('dashboard');

    // Get products and operations from context
    const { products, addProduct, updateProduct, deleteProduct, getCategories } = useProducts();

    // Modal state management
    const [modalType, setModalType] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);

    // Get unique categories for the form select
    const categories = useMemo(() => getCategories(), [getCategories]);

    // ============ Modal Handlers ============

    const handleOpenAdd = () => {
        setSelectedProduct(null);
        setModalType('add');
    };

    const handleOpenEdit = (product) => {
        setSelectedProduct(product);
        setModalType('edit');
    };

    const handleOpenDelete = (product) => {
        setSelectedProduct(product);
        setModalType('delete');
    };

    const handleCloseModal = () => {
        setModalType(null);
        setSelectedProduct(null);
    };

    // ============ CRUD Handlers ============

    const handleAddProduct = (data) => {
        addProduct(data);
        handleCloseModal();
    };

    const handleEditProduct = (data) => {
        if (selectedProduct) {
            updateProduct(selectedProduct.id, data);
        }
        handleCloseModal();
    };

    const handleDeleteProduct = (id) => {
        deleteProduct(id);
        handleCloseModal();
    };

    // ============ Tab Navigation ============
    const tabs = [
        { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
        { id: 'orders', label: 'Orders', icon: ShoppingBagIcon },
        { id: 'products', label: 'Products', icon: InventoryIcon },
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 py-8">
                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                        Admin Panel
                    </h1>

                    {/* Tabs */}
                    <div className="border-b border-gray-200 dark:border-gray-700">
                        <nav className="-mb-px flex space-x-8 overflow-x-auto" aria-label="Tabs">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`
                                            group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap
                                            ${activeTab === tab.id
                                                ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                                            }
                                        `}
                                    >
                                        <Icon className={`
                                            -ml-0.5 mr-2 h-5 w-5
                                            ${activeTab === tab.id ? 'text-emerald-500 dark:text-emerald-400' : 'text-gray-400 group-hover:text-gray-500 dark:text-gray-500'}
                                        `} />
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </nav>
                    </div>
                </div>

                {/* Tab Content */}
                <div className="mt-6">
                    {/* Dashboard Tab */}
                    {activeTab === 'dashboard' && <AdminDashboard />}

                    {/* Orders Tab */}
                    {activeTab === 'orders' && <AdminOrders />}

                    {/* Products Tab */}
                    {activeTab === 'products' && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Products Inventory</h2>
                                <button
                                    onClick={handleOpenAdd}
                                    className="flex items-center justify-center gap-2 
                                            px-4 py-2 rounded-lg
                                            bg-emerald-600 hover:bg-emerald-700
                                            text-white font-medium
                                            shadow-sm transition-colors"
                                >
                                    <AddIcon />
                                    Add Product
                                </button>
                            </div>

                            {/* Products Grid */}
                            {products.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {products.map((product) => (
                                        <AdminProductCard
                                            key={product.id}
                                            product={product}
                                            onEdit={handleOpenEdit}
                                            onDelete={handleOpenDelete}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-20 text-center bg-white dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                                    <InventoryIcon sx={{ fontSize: 48 }} className="text-gray-400 mb-4" />
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                        No products yet
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                                        Get started by adding your first product
                                    </p>
                                    <button
                                        onClick={handleOpenAdd}
                                        className="text-emerald-600 hover:text-emerald-700 font-medium"
                                    >
                                        Add New Product
                                    </button>
                                </div>
                            )}

                            {/* Modals are shared for products tab */}
                            {/* Add Product Modal */}
                            <Modal
                                isOpen={modalType === 'add'}
                                onClose={handleCloseModal}
                                title="Add New Product"
                                size="md"
                            >
                                <ProductForm
                                    product={null}
                                    categories={categories}
                                    onSubmit={handleAddProduct}
                                    onCancel={handleCloseModal}
                                />
                            </Modal>

                            {/* Edit Product Modal */}
                            <Modal
                                isOpen={modalType === 'edit'}
                                onClose={handleCloseModal}
                                title="Edit Product"
                                size="md"
                            >
                                <ProductForm
                                    product={selectedProduct}
                                    categories={categories}
                                    onSubmit={handleEditProduct}
                                    onCancel={handleCloseModal}
                                />
                            </Modal>

                            {/* Delete Confirmation Modal */}
                            <DeleteConfirmModal
                                isOpen={modalType === 'delete'}
                                onClose={handleCloseModal}
                                onConfirm={handleDeleteProduct}
                                product={selectedProduct}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Admin;
