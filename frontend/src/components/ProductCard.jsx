import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product }) => {
    const { addToCart } = useContext(CartContext);
    const [loading, setLoading] = useState(false);

    const handleAddToCart = async () => {
        setLoading(true);
        try {
            await addToCart(product.id, 1);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col">
            <Link to={`/product/${product.id}`} className="block">
                <div className="h-48 bg-gray-200 relative overflow-hidden group">
                    <img
                        src={product.images && product.images.length > 0 ? product.images[0] : `https://source.unsplash.com/random/400x300/?${product.categoryName || 'product'}`}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 right-2 bg-white px-2 py-1 text-xs font-bold rounded text-indigo-600 shadow">
                        ${product.price.toFixed(2)}
                    </div>
                </div>
            </Link>
            <div className="p-5 flex-grow flex flex-col">
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                    {product.categoryName}
                </div>
                <Link to={`/product/${product.id}`}>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 hover:text-indigo-600 transition-colors">{product.name}</h3>
                </Link>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
                    {product.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                    <span className="text-sm font-medium text-gray-500">
                        {product.stockQuantity > 0 ? `${product.stockQuantity} in stock` : <span className="text-red-500">Out of stock</span>}
                    </span>
                    <button
                        onClick={handleAddToCart}
                        disabled={product.stockQuantity === 0 || loading}
                        className={`flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-colors ${
                            product.stockQuantity === 0
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800 shadow-md hover:shadow-lg'
                        }`}
                    >
                        {loading ? (
                            <span className="animate-spin mr-2 border-2 border-white border-t-transparent rounded-full w-4 h-4"></span>
                        ) : (
                            <ShoppingCart className="w-4 h-4 mr-2" />
                        )}
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
