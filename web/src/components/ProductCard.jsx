import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const ProductCard = ({ product, isFavorite, onToggleFavorite }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 group"
        >
            <Link to={`/product/${product.id}`} className="block relative aspect-square">
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
            </Link>
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <Link to={`/product/${product.id}`} className="hover:text-blue-600 transition-colors">
                        <h3 className="font-semibold text-lg line-clamp-1">{product.title}</h3>
                    </Link>
                    <button
                        onClick={() => onToggleFavorite(product.id)}
                        className={`p-1.5 rounded-full transition-all ${isFavorite ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:text-red-500 hover:bg-red-50'}`}
                    >
                        <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
                    </button>
                </div>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4 h-10">{product.description}</p>
                <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-900">${product.price}</span>
                    <Link
                        to={`/product/${product.id}`}
                        className="text-blue-600 text-sm font-semibold hover:underline"
                    >
                        Details →
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
