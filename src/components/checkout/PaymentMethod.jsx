import { LocalAtm, PhoneAndroid, AccountBalanceWallet } from '@mui/icons-material';

const PaymentMethod = ({ selectedMethod, setSelectedMethod, paymentDetails, setPaymentDetails, errors }) => {
    const methods = [
        {
            id: 'cod',
            name: 'Cash on Delivery',
            icon: LocalAtm,
            description: 'Pay when you receive your order',
            fields: []
        },
        {
            id: 'instapay',
            name: 'InstaPay',
            icon: PhoneAndroid,
            description: 'Pay via InstaPay transfer',
            fields: [{ name: 'instapayNumber', label: 'Mobile/Account Number', placeholder: 'Enter your InstaPay number' }]
        },
        {
            id: 'vodafoneCash',
            name: 'Vodafone Cash',
            icon: AccountBalanceWallet,
            description: 'Pay via Vodafone Cash wallet',
            fields: [{ name: 'vodafoneWallet', label: 'Wallet Number', placeholder: 'Enter your wallet number' }]
        }
    ];

    const handleMethodSelect = (methodId) => {
        setSelectedMethod(methodId);
        // Clear previous payment details when switching methods
        setPaymentDetails({});
    };

    const handleFieldChange = (e) => {
        const { name, value } = e.target;
        setPaymentDetails(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                <AccountBalanceWallet className="text-emerald-600" />
                Payment Method
            </h2>

            <div className="space-y-3">
                {methods.map((method) => {
                    const IconComponent = method.icon;
                    const isSelected = selectedMethod === method.id;

                    return (
                        <div key={method.id}>
                            {/* Method Card */}
                            <button
                                type="button"
                                onClick={() => handleMethodSelect(method.id)}
                                className={`w-full p-4 rounded-xl border-2 transition-all text-left flex items-start gap-4 ${isSelected
                                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                                        : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                                    }`}
                            >
                                <div className={`p-2 rounded-lg ${isSelected ? 'bg-emerald-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
                                    <IconComponent />
                                </div>
                                <div className="flex-1">
                                    <h3 className={`font-semibold ${isSelected ? 'text-emerald-700 dark:text-emerald-400' : 'text-gray-800 dark:text-gray-200'}`}>
                                        {method.name}
                                    </h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{method.description}</p>
                                </div>
                                {/* Radio indicator */}
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-emerald-500' : 'border-gray-300 dark:border-gray-600'
                                    }`}>
                                    {isSelected && <div className="w-3 h-3 rounded-full bg-emerald-500"></div>}
                                </div>
                            </button>

                            {/* Conditional Fields */}
                            {isSelected && method.fields.length > 0 && (
                                <div className="mt-3 pl-4 border-l-2 border-emerald-500 animate-fade-in">
                                    {method.fields.map((field) => (
                                        <div key={field.name} className="mb-2">
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                                {field.label} *
                                            </label>
                                            <input
                                                type="text"
                                                name={field.name}
                                                value={paymentDetails[field.name] || ''}
                                                onChange={handleFieldChange}
                                                placeholder={field.placeholder}
                                                className={`w-full px-4 py-3 rounded-xl border ${errors[field.name] ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'} bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all`}
                                            />
                                            {errors[field.name] && <p className="text-red-500 text-xs mt-1">{errors[field.name]}</p>}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            {errors.paymentMethod && <p className="text-red-500 text-sm mt-3">{errors.paymentMethod}</p>}
        </div>
    );
};

export default PaymentMethod;
