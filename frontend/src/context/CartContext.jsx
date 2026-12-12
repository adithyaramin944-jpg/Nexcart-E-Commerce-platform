import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const { user } = useContext(AuthContext);

    const fetchCart = async () => {
        if (!user) {
            setCartItems([]);
            return;
        }
        try {
            const response = await api.get('/cart');
            setCartItems(response.data);
        } catch (error) {
            console.error("Failed to fetch cart", error);
        }
    };

    useEffect(() => {
        fetchCart();
    }, [user]);

    const addToCart = async (productId, quantity = 1) => {
        try {
            await api.post('/cart/add', { productId, quantity });
            fetchCart();
        } catch (error) {
            console.error("Failed to add to cart", error);
            throw error;
        }
    };

    const removeFromCart = async (cartItemId) => {
        try {
            await api.delete(`/cart/remove/${cartItemId}`);
            fetchCart();
        } catch (error) {
            console.error("Failed to remove from cart", error);
        }
    };

    const clearCartState = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, fetchCart, clearCartState }}>
            {children}
        </CartContext.Provider>
    );
};
