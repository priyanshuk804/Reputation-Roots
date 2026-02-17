import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/client';
import { Heart, ChevronLeft, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    const { user } = useAuth();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await api.get(`/products/${id}`);
                setProduct(data);
            } catch (error) {
                console.error('Failed to fetch product');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const toggleFavorite = async () => {
        if (!user) return alert('Please login to favorite products');
        const isFavorite = product.favorites?.some(f => f.userId === user.userId);
        try {
            if (isFavorite) {
                await api.delete(`/products/${id}/favorite`);
            } else {
                await api.post(`/products/${id}/favorite`);
            }
            // Refresh product data
            const { data } = await api.get(`/products/${id}`);
            setProduct(data);
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-screen">
            <Loader2 className="animate-spin text-blue-600" size={48} />
        </div>
    );

    if (!product) return <div className="p-8 text-center text-gray-500">Product not found</div>;

    const isFavorite = product.favorites?.some(f => f.userId === user?.userId);

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            <Link to="/" className="inline-flex items-center gap-1 text-gray-500 hover:text-blue-600 mb-8 transition-colors">
                <ChevronLeft size={20} />
                Back to Products
            </Link>
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-3xl overflow-hidden shadow-2xl"
                >
                    <img src={product.image} alt={product.title} className="w-full aspect-square object-cover" />
                </motion.div>
                <div>
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{product.title}</h1>
                    <p className="text-3xl font-bold text-blue-600 mb-8">${product.price}</p>
                    <div className="bg-gray-50 p-6 rounded-2xl mb-8">
                        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-2">Description</h2>
                        <p className="text-gray-600 leading-relaxed">{product.description}</p>
                    </div>
                    <button
                        onClick={toggleFavorite}
                        className={`w-full rounded-2xl py-4 font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${isFavorite ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100' : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-200'}`}
                    >
                        <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
                        {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
