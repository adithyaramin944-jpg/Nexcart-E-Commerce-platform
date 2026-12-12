import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { ShoppingCart, Zap, Star, User, Clock } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);

    const [product, setProduct] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);
    const [addingToCart, setAddingToCart] = useState(false);

    // Review Form State
    const [newRating, setNewRating] = useState(5);
    const [newComment, setNewComment] = useState('');
    const [submittingReview, setSubmittingReview] = useState(false);

    useEffect(() => {
        const fetchProductData = async () => {
            try {
                const [productRes, reviewsRes] = await Promise.all([
                    api.get(`/products/${id}`),
                    api.get(`/products/${id}/reviews`)
                ]);
                setProduct(productRes.data);
                setReviews(reviewsRes.data);
            } catch (error) {
                console.error("Error fetching product details", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProductData();
    }, [id]);

    const handleAddToCart = async () => {
        setAddingToCart(true);
        try {
            await addToCart(product.id, 1);
        } finally {
            setAddingToCart(false);
        }
    };

    const handleBuyNow = async () => {
        try {
            await addToCart(product.id, 1);
            navigate('/checkout');
        } catch (error) {
            console.error("Buy now failed", error);
        }
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }
        setSubmittingReview(true);
        try {
            const response = await api.post(`/products/${id}/reviews`, {
                rating: newRating,
                comment: newComment
            });
            setReviews([response.data, ...reviews]);
            setNewComment('');
            setNewRating(5);
        } catch (error) {
            console.error("Failed to submit review", error);
        } finally {
            setSubmittingReview(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-900">Product not found</h2>
                <button onClick={() => navigate('/')} className="mt-4 text-indigo-600 hover:underline">Back to products</button>
            </div>
        );
    }

    const averageRating = reviews.length > 0 
        ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
        : null;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col lg:flex-row gap-12 mb-16">
                {/* Image Gallery */}
                <div className="lg:w-1/2">
                    <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 mb-4">
                        <img 
                            src={product.images && product.images.length > 0 ? product.images[activeImage] : `https://source.unsplash.com/random/800x800/?${product.categoryName}`}
                            alt={product.name}
                            className="w-full h-full object-contain"
                        />
                    </div>
                    {product.images && product.images.length > 1 && (
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {product.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(idx)}
                                    className={`w-24 h-24 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                                        activeImage === idx ? 'border-indigo-600 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                                    }`}
                                >
                                    <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Product Info */}
                <div className="lg:w-1/2 flex flex-col">
                    <div className="mb-2">
                        <span className="text-indigo-600 font-semibold tracking-wide uppercase text-sm">{product.categoryName}</span>
                    </div>
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
                    
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="flex items-center text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-5 h-5 ${i < Math.round(averageRating || 0) ? 'fill-current' : 'text-gray-300'}`} />
                            ))}
                            <span className="ml-2 text-gray-900 font-bold">{averageRating || 'No reviews'}</span>
                        </div>
                        <span className="text-gray-400">|</span>
                        <span className="text-gray-500 font-medium">{reviews.length} Customer Reviews</span>
                    </div>

                    <div className="text-3xl font-bold text-gray-900 mb-6">
                        ${product.price.toFixed(2)}
                    </div>

                    <p className="text-gray-600 text-lg leading-relaxed mb-8">
                        {product.description}
                    </p>

                    <div className="mb-8">
                        <div className="flex items-center space-x-2 text-sm">
                            <div className={`w-3 h-3 rounded-full ${product.stockQuantity > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                            <span className={product.stockQuantity > 0 ? 'text-green-700' : 'text-red-700'}>
                                {product.stockQuantity > 0 ? `In Stock (${product.stockQuantity} available)` : 'Out of Stock'}
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                        <button
                            onClick={handleAddToCart}
                            disabled={product.stockQuantity === 0 || addingToCart}
                            className="flex-1 flex items-center justify-center px-8 py-4 bg-indigo-50 text-indigo-700 rounded-xl font-bold hover:bg-indigo-100 transition-colors border-2 border-indigo-100 disabled:opacity-50"
                        >
                            <ShoppingCart className="w-5 h-5 mr-2" />
                            {addingToCart ? 'Adding...' : 'Add to Cart'}
                        </button>
                        <button
                            onClick={handleBuyNow}
                            disabled={product.stockQuantity === 0}
                            className="flex-1 flex items-center justify-center px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-[0.98] disabled:opacity-50"
                        >
                            <Zap className="w-5 h-5 mr-2" />
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            <div className="border-t border-gray-200 pt-16">
                <div className="flex flex-col md:flex-row justify-between items-start mb-12">
                    <div className="mb-8 md:mb-0">
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Customer Reviews</h2>
                        <p className="text-gray-500">Read what others have to say about this product.</p>
                    </div>
                    {user && (
                        <div className="w-full md:w-1/2 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Write a Review</h3>
                            <form onSubmit={handleReviewSubmit}>
                                <div className="flex items-center space-x-2 mb-4">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setNewRating(star)}
                                            className={`focus:outline-none transition-transform hover:scale-110 ${star <= newRating ? 'text-yellow-400' : 'text-gray-300'}`}
                                        >
                                            <Star className={`w-8 h-8 ${star <= newRating ? 'fill-current' : ''}`} />
                                        </button>
                                    ))}
                                </div>
                                <textarea
                                    required
                                    rows="3"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none mb-4 transition-all"
                                    placeholder="Your thoughts on this product..."
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                ></textarea>
                                <button
                                    type="submit"
                                    disabled={submittingReview}
                                    className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
                                >
                                    {submittingReview ? 'Posting...' : 'Post Review'}
                                </button>
                            </form>
                        </div>
                    )}
                </div>

                <div className="space-y-8">
                    {reviews.length > 0 ? (
                        reviews.map((review) => (
                            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                                            {review.username.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">{review.username}</h4>
                                            <div className="flex items-center text-yellow-400">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-200'}`} />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center text-gray-400 text-sm">
                                        <Clock className="w-4 h-4 mr-1.5" />
                                        {new Date(review.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                                <p className="text-gray-600 text-lg italic leading-relaxed">
                                    "{review.comment}"
                                </p>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                            <p className="text-gray-500 italic">No reviews yet. Be the first to review this product!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
