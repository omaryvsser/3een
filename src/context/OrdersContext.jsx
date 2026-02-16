import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';

const OrdersContext = createContext();

export const useOrders = () => {
    return useContext(OrdersContext);
};

export const OrdersProvider = ({ children }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch orders from JSON Server
    const fetchOrders = useCallback(async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:3001/orders');
            if (!response.ok) throw new Error('Failed to fetch orders');
            const data = await response.json();
            // Sort by date descending (newest first)
            const sortedData = data.sort((a, b) => new Date(b.date) - new Date(a.date));
            setOrders(sortedData);
            setError(null);
        } catch (err) {
            console.error('Error fetching orders:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    // Initial load
    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    // Add a new order
    const addOrder = useCallback(async (orderData) => {
        try {
            const newOrder = {
                id: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                date: new Date().toISOString(),
                status: 'Pending',
                ...orderData
            };

            const response = await fetch('http://localhost:3001/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newOrder),
            });

            if (!response.ok) throw new Error('Failed to add order');

            const savedOrder = await response.json();
            setOrders(prevOrders => [savedOrder, ...prevOrders]);
            return savedOrder.id;
        } catch (err) {
            console.error('Error adding order:', err);
            return null;
        }
    }, []);

    // Update order status
    const updateOrderStatus = useCallback(async (orderId, newStatus) => {
        try {
            const response = await fetch(`http://localhost:3001/orders/${orderId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: newStatus }),
            });

            if (!response.ok) throw new Error('Failed to update order status');

            const updatedOrder = await response.json();
            setOrders(prevOrders =>
                prevOrders.map(order =>
                    order.id === orderId ? updatedOrder : order
                )
            );
            return true;
        } catch (err) {
            console.error('Error updating order status:', err);
            return false;
        }
    }, []);

    // Get order by ID
    const getOrderById = useCallback((orderId) => {
        return orders.find(order => order.id === orderId);
    }, [orders]);

    // Computed stats
    const stats = useMemo(() => {
        const totalOrders = orders.length;
        const totalSales = orders.reduce((sum, order) => sum + (parseFloat(order.total) || 0), 0);

        // Calculate sales today
        const today = new Date().toISOString().split('T')[0];
        const ordersToday = orders.filter(order => order.date.startsWith(today));
        const salesToday = ordersToday.reduce((sum, order) => sum + (parseFloat(order.total) || 0), 0);
        const pendingOrders = orders.filter(order => order.status === 'Pending').length;

        return {
            totalOrders,
            totalSales,
            salesToday,
            ordersToday: ordersToday.length,
            pendingOrders
        };
    }, [orders]);

    const value = {
        orders,
        loading,
        error,
        addOrder,
        updateOrderStatus,
        getOrderById,
        stats,
        refreshOrders: fetchOrders
    };

    return (
        <OrdersContext.Provider value={value}>
            {children}
        </OrdersContext.Provider>
    );
};
