import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(); // To carry user, login/out, register, flags

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => { // To wrap app and provide auth functionality
    const [user, setUser] = useState(null); // null means no user logged in , object means user logged in
    const [loading, setLoading] = useState(true); // true means loading, false means loaded
    const [error, setError] = useState(null);

    // Initialize user from localStorage
    useEffect(() => {
        const storedUser = localStorage.getItem('user_session');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false); // false means the session is loaded
    }, []);

    // Login function
    const login = async (email, password) => {
        try {
            setError(null);
            // Fetch user matching email and password
            const response = await fetch(`http://localhost:3001/users?email=${email}&password=${password}`);
            if (!response.ok) throw new Error('Failed to login');

            const users = await response.json();

            if (users.length > 0) {
                const foundUser = users[0];
                // Create session data
                const sessionUser = {
                    id: foundUser.id,
                    firstName: foundUser.firstName,
                    lastName: foundUser.lastName,
                    email: foundUser.email,
                    phone: foundUser.phone,
                    role: foundUser.role
                };

                localStorage.setItem('user_session', JSON.stringify(sessionUser));
                setUser(sessionUser);
                return { success: true };
            } else {
                return { success: false, message: 'Invalid email or password' };
            }
        } catch (err) {
            console.error('Login error:', err);
            setError(err.message);
            return { success: false, message: 'Login failed. Please try again.' };
        }
    };

    // Register function
    const register = async (userData) => {
        try {
            setError(null);
            // Check if user already exists
            const checkResponse = await fetch(`http://localhost:3001/users?email=${userData.email}`);
            const existingUsers = await checkResponse.json();

            if (existingUsers.length > 0) {
                return { success: false, message: 'User with this email already exists' };
            }

            // Add new user
            const newUser = {
                ...userData,
                role: 'client' // Default role
            };

            const response = await fetch('http://localhost:3001/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newUser),
            });

            if (!response.ok) throw new Error('Failed to register');

            return { success: true };
        } catch (err) {
            console.error('Registration error:', err);
            setError(err.message);
            return { success: false, message: 'Registration failed. Please try again.' };
        }
    };

    // Logout function
    const logout = () => {
        localStorage.removeItem('user_session');
        setUser(null); // guest mode
    };

    const value = {
        user,
        loading,
        error,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin'
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
