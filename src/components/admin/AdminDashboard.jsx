import { useOrders } from '../../context/OrdersContext';
import { useProducts } from '../../context/ProductsContext';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import inventoryIcon from '@mui/icons-material/Inventory';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import InventoryIcon from '@mui/icons-material/Inventory'; // Material UI handles duplicate imports gracefully usually but let's be clean

const StatCard = ({ title, value, icon: Icon, color, subtext }) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</h3>
                {subtext && <p className="text-xs text-gray-500 mt-2">{subtext}</p>}
            </div>
            <div className={`p-3 rounded-lg ${color}`}>
                <Icon className="text-white" fontSize="medium" />
            </div>
        </div>
    </div>
);

const AdminDashboard = () => {
    const { stats } = useOrders();
    const { products } = useProducts();

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(amount);
    };

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Dashboard Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Revenue"
                    value={formatCurrency(stats.totalSales)}
                    icon={AttachMoneyIcon}
                    color="bg-emerald-500"
                    subtext={`${formatCurrency(stats.salesToday)} today`}
                />
                <StatCard
                    title="Total Orders"
                    value={stats.totalOrders}
                    icon={ShoppingBagIcon}
                    color="bg-blue-500"
                    subtext={`${stats.pendingOrders} pending`}
                />
                <StatCard
                    title="Total Products"
                    value={products.length}
                    icon={InventoryIcon}
                    color="bg-purple-500"
                    subtext="In inventory"
                />
                <StatCard
                    title="Daily Sales"
                    value={stats.ordersToday}
                    icon={TrendingUpIcon}
                    color="bg-orange-500"
                    subtext="Orders placed today"
                />
            </div>

            {/* Recent Activity or Chart placeholder could go here */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            Check <strong>Pending Orders</strong> to verify and ship new customer requests.
                        </p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            Update <strong>Product Inventory</strong> to ensure stock levels are accurate.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
