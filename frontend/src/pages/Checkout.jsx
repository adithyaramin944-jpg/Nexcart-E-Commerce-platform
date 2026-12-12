import React, { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { CreditCard, Truck, CheckCircle } from 'lucide-react';

const Checkout = () => {
    const { cartItems, fetchCart } = useContext(CartContext);
    const [address, setAddress] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    const handleCheckout = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.post('/orders/place', { shippingAddress: address });
            setSuccess(true);
            fetchCart(); // This will clear the cart in frontend as backend cleared it
            setTimeout(() => {
                navigate('/orders');
            }, 3000);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to place order. Check stock availability.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="max-w-2xl mx-auto px-4 py-16 text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 mb-6">
                    <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Order Placed Successfully!</h2>
                <p className="text-gray-500 mb-8">
                    Thank you for your purchase. You are being redirected to your order history.
                </p>
            </div>
        );
    }

    if (cartItems.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Checkout</h1>
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="w-full lg:w-2/3">
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mb-6">
                        <div className="flex items-center space-x-3 mb-6 border-b border-gray-100 pb-4">
                            <Truck className="text-indigo-600 w-6 h-6" />
                            <h2 className="text-xl font-bold text-gray-900">Shipping Details</h2>
                        </div>
                        <form onSubmit={handleCheckout} id="checkout-form">
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Shipping Address
                                </label>
                                <textarea
                                    required
                                    rows="3"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                    placeholder="Enter your full shipping address..."
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                ></textarea>
                            </div>

                            <div className="flex items-center space-x-3 mb-6 border-b border-gray-100 pb-4 pt-4">
                                <CreditCard className="text-indigo-600 w-6 h-6" />
                                <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-gray-600 text-sm mb-6">
                                ℹ️ Payment simulation is active. No real credit card is needed.
                            </div>
                            
                            {error && (
                                <div className="bg-red-50 text-red-500 p-4 rounded-lg text-sm mb-6 border border-red-100">
                                    {error}
                                </div>
                            )}
                        </form>
                    </div>
                </div>

                <div className="w-full lg:w-1/3">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
                        <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                            {cartItems.map(item => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <span className="text-gray-600 line-clamp-1 pr-4">{item.quantity}x {item.productName}</span>
                                    <span className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-gray-200 pt-4 space-y-3 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax (8%)</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-xl text-gray-900">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                        <button
                            form="checkout-form"
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
