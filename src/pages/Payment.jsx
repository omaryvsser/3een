import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrdersContext';
import { Home, CheckCircleOutline, ArrowBack } from '@mui/icons-material';

// Components
import CustomerInfoForm from '../components/checkout/CustomerInfoForm';
import PaymentMethod from '../components/checkout/PaymentMethod';
import OrderSummary from '../components/checkout/OrderSummary';
import ConfirmButton from '../components/checkout/ConfirmButton';

const Payment = () => {
    const navigate = useNavigate();
    const { cart, clearCart, totalPrice } = useCart();
    const { addOrder } = useOrders();

    // Form state
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: ''
    });
    const [selectedMethod, setSelectedMethod] = useState('');
    const [paymentDetails, setPaymentDetails] = useState({});
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);

    // Validation
    const validateForm = () => {
        const newErrors = {};

        // Customer info validation
        if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        // Payment method validation
        if (!selectedMethod) {
            newErrors.paymentMethod = 'Please select a payment method';
        } else if (selectedMethod === 'instapay' && !paymentDetails.instapayNumber?.trim()) {
            newErrors.instapayNumber = 'InstaPay number is required';
        } else if (selectedMethod === 'vodafoneCash' && !paymentDetails.vodafoneWallet?.trim()) {
            newErrors.vodafoneWallet = 'Wallet number is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle order confirmation
    const handleConfirmOrder = async () => {
        if (!validateForm()) return;

        setIsLoading(true);

        // Simulate order processing
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Create Order Object
        const orderData = {
            customer: formData,
            items: cart,
            total: (totalPrice + 60).toFixed(2), // Including shipping
            shipping: 60,
            paymentMethod: selectedMethod,
            paymentDetails: paymentDetails
        };

        // Save order via context
        addOrder(orderData);

        // Clear cart and show success
        clearCart();
        setIsLoading(false);
        setOrderSuccess(true);
    };

    // Empty cart redirect
    if (cart.length === 0 && !orderSuccess) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
                <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-full mb-4">
                    <ArrowBack className="text-gray-400 text-4xl" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Your cart is empty</h2>
                <p className="text-gray-500 dark:text-gray-400 mb-6">Add some items before checking out.</p>
                <button
                    onClick={() => navigate('/')}
                    className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                >
                    Continue Shopping
                </button>
            </div>
        );
    }

    // Success state
    if (orderSuccess) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center">
                <div className="bg-emerald-100 dark:bg-emerald-900/30 p-6 rounded-full mb-6 animate-bounce">
                    <CheckCircleOutline className="text-emerald-600 dark:text-emerald-400" style={{ fontSize: 64 }} />
                </div>
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-3">Order Confirmed!</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-2 max-w-md">
                    Thank you for your order. You will receive a confirmation email shortly.
                </p>
                <p className="text-emerald-600 dark:text-emerald-400 font-semibold mb-8">
                    Order Total: ${totalPrice} + 60 EGP Shipping
                </p>
                <Link
                    to="/"
                    className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors shadow-lg flex items-center gap-2"
                >
                    <Home />
                    Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-300">
            <div className="container mx-auto px-4">

                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-8">
                    <Link to="/" className="flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                        <Home fontSize="small" />
                        <span>Home</span>
                    </Link>
                    <span>/</span>
                    <Link to="/cart" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                        Cart
                    </Link>
                    <span>/</span>
                    <span className="text-gray-800 dark:text-gray-200 font-medium">Checkout</span>
                </nav>

                {/* Page Title */}
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Checkout</h1>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: Forms */}
                    <div className="lg:col-span-2 space-y-6">
                        <CustomerInfoForm
                            formData={formData}
                            setFormData={setFormData}
                            errors={errors}
                        />
                        <PaymentMethod
                            selectedMethod={selectedMethod}
                            setSelectedMethod={setSelectedMethod}
                            paymentDetails={paymentDetails}
                            setPaymentDetails={setPaymentDetails}
                            errors={errors}
                        />

                        {/* Mobile: Confirm Button */}
                        <div className="lg:hidden">
                            <ConfirmButton onConfirm={handleConfirmOrder} isLoading={isLoading} />
                        </div>
                    </div>

                    {/* Right Column: Summary */}
                    <div className="lg:col-span-1 space-y-6">
                        <OrderSummary />

                        {/* Desktop: Confirm Button */}
                        <div className="hidden lg:block">
                            <ConfirmButton onConfirm={handleConfirmOrder} isLoading={isLoading} />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Payment;
