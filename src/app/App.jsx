import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import { CartProvider } from '../context/CartContext';
import { ProductsProvider } from '../context/ProductsContext';
import { AuthProvider } from '../context/AuthContext';
import { OrdersProvider } from '../context/OrdersContext';
// Layouts
import MainLayout from '../layouts/MainLayout';
// Pages
import Home from '../pages/Home';
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import Admin from '../pages/Admin';
import Category from '../pages/Category';
import ProductDetails from '../pages/ProductDetails';
import Cart from '../pages/Cart';
import Payment from '../pages/Payment';
import NotFound from '../pages/NotFound';
// Auth
import ProtectedRoute from '../components/auth/ProtectedRoute';

function App() {
    return (
        <AuthProvider>
            <ThemeProvider>
                <CartProvider>
                    <ProductsProvider>
                        <OrdersProvider>
                            <Router>
                                <Routes>
                                    {/* Public Routes */}
                                    <Route path="/login" element={<Login />} />
                                    <Route path="/register" element={<Register />} />

                                    <Route path="/" element={<MainLayout />}>
                                        <Route index element={<Home />} />
                                        <Route path="deals" element={<Category />} />
                                        <Route path="category/:categoryName" element={<Category />} />
                                        <Route path="product/:id" element={<ProductDetails />} />

                                        {/* Client Protected Routes */}
                                        <Route
                                            path="cart"
                                            element={
                                                <ProtectedRoute allowedRoles={['client', 'admin']}>
                                                    <Cart />
                                                </ProtectedRoute>
                                            }
                                        />
                                        <Route
                                            path="payment"
                                            element={
                                                <ProtectedRoute allowedRoles={['client', 'admin']}>
                                                    <Payment />
                                                </ProtectedRoute>
                                            }
                                        />

                                        {/* Admin Protected Routes */}
                                        <Route
                                            path="admin"
                                            element={
                                                <ProtectedRoute allowedRoles={['admin']}>
                                                    <Admin />
                                                </ProtectedRoute>
                                            }
                                        />

                                        <Route path="*" element={<NotFound />} />
                                    </Route>
                                </Routes>
                            </Router>
                        </OrdersProvider>
                    </ProductsProvider>
                </CartProvider>
            </ThemeProvider>
        </AuthProvider>
    );
}

export default App;
