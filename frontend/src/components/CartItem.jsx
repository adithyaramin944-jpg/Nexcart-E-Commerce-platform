import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Trash2 } from 'lucide-react';

const CartItem = ({ item }) => {
    const { removeFromCart } = useContext(CartContext);

    return (
        <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border border-gray-100 mb-4 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden">
                    <img 
                        src={item.imageUrl || `https://source.unsplash.com/random/100x100/?product`} 
                        alt={item.productName} 
                        className="w-full h-full object-cover"
                    />
                </div>
                <div>
                    <h4 className="text-lg font-semibold text-gray-900">{item.productName}</h4>
                    <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                    <p className="text-indigo-600 font-bold">${item.price.toFixed(2)}</p>
                </div>
            </div>
            <div className="flex items-center space-x-4">
                <div className="text-right mr-4">
                    <p className="text-sm text-gray-500">Subtotal</p>
                    <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    title="Remove item"
                >
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default CartItem;
