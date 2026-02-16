import { CheckCircle } from '@mui/icons-material';

const ConfirmButton = ({ onConfirm, isLoading }) => {
    return (
        <button
            onClick={onConfirm}
            disabled={isLoading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-emerald-200/50 dark:shadow-none transition-all duration-300 flex items-center justify-center gap-2 group"
        >
            {isLoading ? (
                <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                </>
            ) : (
                <>
                    <CheckCircle />
                    Confirm Order
                </>
            )}
        </button>
    );
};

export default ConfirmButton;
