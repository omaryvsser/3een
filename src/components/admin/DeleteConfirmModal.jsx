/**
 * DeleteConfirmModal Component - Confirmation dialog for deleting products
 * 
 * Shows a warning message with product name and requires user confirmation
 * before proceeding with deletion.
 * 
 * Props:
 * - isOpen: boolean - Controls modal visibility
 * - onClose: function - Called when modal should close
 * - onConfirm: function - Called when delete is confirmed
 * - product: Object - Product being deleted (for display purposes)
 */

import Modal from '../common/Modal';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, product }) => {
    if (!product) return null;

    const handleConfirm = () => {
        onConfirm(product.id);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Delete Product" size="sm">
            <div className="text-center py-4">
                {/* Warning Icon */}
                <div className="mx-auto w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 
                                flex items-center justify-center mb-4">
                    <WarningAmberIcon className="text-red-500" sx={{ fontSize: 40 }} />
                </div>

                {/* Warning Message */}
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Are you sure?
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                    You are about to delete:
                </p>
                <p className="text-gray-900 dark:text-white font-medium text-lg mb-4">
                    "{product.name}"
                </p>
                <p className="text-sm text-red-500 dark:text-red-400">
                    This action cannot be undone.
                </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                    onClick={onClose}
                    className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600
                               text-gray-700 dark:text-gray-300 
                               hover:bg-gray-100 dark:hover:bg-gray-700
                               transition-colors font-medium"
                >
                    Cancel
                </button>
                <button
                    onClick={handleConfirm}
                    className="flex-1 px-4 py-2.5 rounded-lg
                               bg-red-500 hover:bg-red-600
                               text-white font-semibold
                               transition-colors"
                >
                    Delete
                </button>
            </div>
        </Modal>
    );
};

export default DeleteConfirmModal;
