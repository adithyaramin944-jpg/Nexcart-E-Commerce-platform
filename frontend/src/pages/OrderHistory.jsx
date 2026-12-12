import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Package, Clock } from 'lucide-react';

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get('/orders/history');
                setOrders(response.data);
            } catch (error) {
                console.error("Failed to fetch orders", error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gray-100 mb-6">
                    <Package className="w-12 h-12 text-gray-400" />
                </div>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-4">No Orders Yet</h2>
                <p className="text-gray-500 max-w-md mx-auto">
                    You haven't placed any orders. Start shopping to see your history here.
                </p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Order History</h1>
            <div className="space-y-6">
                {orders.map((order) => (
                    <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Order Placed</p>
                                <p className="font-medium text-gray-900">
                                    {new Date(order.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                                <p className="font-medium text-gray-900">${order.totalAmount.toFixed(2)}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Order #</p>
                                <p className="font-medium text-gray-900">{order.id}</p>
                            </div>
                            <div className="mt-2 sm:mt-0">
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800">
                                    <Clock className="w-4 h-4 mr-1.5" />
                                    {order.status}
                                </span>
                            </div>
                        </div>
                        <div className="p-6">
                            <h4 className="font-semibold text-gray-900 mb-4">Items in Order</h4>
                            <div className="space-y-4">
                                {order.items.map((item) => (
                                    <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                                        <div className="flex items-center">
                                            <span className="w-8 h-8 rounded bg-gray-100 text-gray-600 flex items-center justify-center font-medium mr-4">
                                                {item.quantity}x
                                            </span>
                                            <span className="font-medium text-gray-800">{item.productName}</span>
                                        </div>
                                        <span className="text-gray-600">${item.price.toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 pt-6 border-t border-gray-100">
                                <h4 className="text-sm font-medium text-gray-500 mb-2">Shipping Address</h4>
                                <p className="text-gray-800">{order.shippingAddress}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrderHistory;
