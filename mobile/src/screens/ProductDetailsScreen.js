import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Heart, ChevronLeft } from 'lucide-react-native';

const ProductDetailsScreen = ({ route, navigation }) => {
    const { id } = route.params;
    const [product, setProduct] = useState(null);
    const { user } = useAuth();

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const { data } = await api.get(`/products/${id}`);
            setProduct(data);
        } catch (err) {
            console.error(err);
        }
    };

    const toggleFavorite = async () => {
        if (!user) return;
        const isFavorite = product.favorites?.some(f => f.userId === parseInt(user?.userId));
        try {
            if (isFavorite) {
                await api.delete(`/products/${id}/favorite`);
            } else {
                await api.post(`/products/${id}/favorite`);
            }
            fetchProduct();
        } catch (err) {
            console.error(err);
        }
    };

    if (!product) return null;

    const isFavorite = product.favorites?.some(f => f.userId === parseInt(user?.userId));

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft size={24} color="#000" />
                </TouchableOpacity>
            </View>
            <Image source={{ uri: product.image }} style={styles.image} />
            <View style={styles.content}>
                <Text style={styles.title}>{product.title}</Text>
                <Text style={styles.price}>${product.price}</Text>
                <Text style={styles.descriptionLabel}>Description</Text>
                <Text style={styles.description}>{product.description}</Text>
                <TouchableOpacity
                    style={[styles.favoriteButton, isFavorite && styles.unfavoriteButton]}
                    onPress={toggleFavorite}
                >
                    <Heart size={20} color={isFavorite ? '#ef4444' : '#fff'} fill={isFavorite ? '#ef4444' : 'none'} />
                    <Text style={[styles.favoriteText, isFavorite && styles.unfavoriteText]}>
                        {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: { padding: 20, paddingTop: 50 },
    image: { width: '100%', height: 350 },
    content: { padding: 25 },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
    price: { fontSize: 24, fontWeight: 'bold', color: '#2563eb', marginBottom: 20 },
    descriptionLabel: { fontSize: 14, fontWeight: 'bold', color: '#94a3b8', textTransform: 'uppercase', marginBottom: 10 },
    description: { fontSize: 16, color: '#475569', lineHeight: 24, marginBottom: 30 },
    favoriteButton: { backgroundColor: '#2563eb', padding: 18, borderRadius: 15, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
    unfavoriteButton: { backgroundColor: '#fee2e2', borderWidth: 1, borderColor: '#fecaca' },
    favoriteText: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginLeft: 10 },
    unfavoriteText: { color: '#ef4444' }
});

export default ProductDetailsScreen;
