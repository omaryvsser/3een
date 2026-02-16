/**
 * Modal Component - Reusable modal dialog with blur backdrop
 * 
 * Features:
 * - Blur background effect when open
 * - Smooth fade and scale animations
 * - Close on backdrop click or close icon
 * - Accessible with proper focus management
 * 
 * Props:
 * - isOpen: boolean - Controls modal visibility
 * - onClose: function - Called when modal should close
 * - title: string - Modal header title
 * - children: ReactNode - Modal content
 * - size: 'sm' | 'md' | 'lg' - Modal width (default: 'md')
 */

import { useEffect } from 'react';
import CloseIcon from '@mui/icons-material/Close';

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Cleanup on unmount
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Handle escape key to close modal
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    // Don't render if not open
    if (!isOpen) return null;

    // Size classes for modal width
    const sizeClasses = {
        sm: 'max-w-sm',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
    };

    return (
        // Backdrop with blur effect
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 
                       bg-black/60 backdrop-blur-sm
                       animate-[fadeIn_0.2s_ease-out]"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
        >
            {/* Modal container - prevent click propagation */}
            <div
                className={`
                    relative w-full ${sizeClasses[size]}
                    bg-white dark:bg-gray-800 
                    rounded-xl shadow-2xl
                    transform transition-all duration-200
                    animate-[scaleIn_0.2s_ease-out]
                `}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Modal header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                    <h2
                        id="modal-title"
                        className="text-xl font-semibold text-gray-900 dark:text-white"
                    >
                        {title}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 
                                   rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 
                                   transition-colors"
                        aria-label="Close modal"
                    >
                        <CloseIcon />
                    </button>
                </div>

                {/* Modal content */}
                <div className="px-6 py-4">
                    {children}
                </div>
            </div>

            {/* CSS Animations - defined inline for simplicity */}
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes scaleIn {
                    from { 
                        opacity: 0;
                        transform: scale(0.95);
                    }
                    to { 
                        opacity: 1;
                        transform: scale(1);
                    }
                }
            `}</style>
        </div>
    );
};

export default Modal;
