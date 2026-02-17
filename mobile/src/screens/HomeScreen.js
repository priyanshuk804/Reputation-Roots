import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Search, Heart } from 'lucide-react-native';

const HomeScreen = ({ navigation }) => {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        fetchProducts();
    }, [search]);

    const fetchProducts = async () => {
        try {
            const { data } = await api.get(`/products?search=${search}`);
            setProducts(data.products);
        } catch (err) {
            console.error(err);
        }
    };

    const toggleFavorite = async (id, isFavorite) => {
        if (!user) return; // In real app, prompt login
        try {
            if (isFavorite) {
                await api.delete(`/products/${id}/favorite`);
            } else {
                await api.post(`/products/${id}/favorite`);
            }
            fetchProducts();
        } catch (err) {
            console.error(err);
        }
    };

    const renderProduct = ({ item }) => {
        const isFavorite = item.favorites?.some(f => f.userId === parseInt(user?.userId));
        return (
            <TouchableOpacity
                style={styles.card}
                onPress={() => navigation.navigate('ProductDetails', { id: item.id })}
            >
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.info}>
                    <Text style={styles.productTitle}>{item.title}</Text>
                    <Text style={styles.price}>${item.price}</Text>
                </View>
                <TouchableOpacity
                    style={styles.heart}
                    onPress={() => toggleFavorite(item.id, isFavorite)}
                >
                    <Heart size={20} color={isFavorite ? '#ef4444' : '#94a3b8'} fill={isFavorite ? '#ef4444' : 'none'} />
                </TouchableOpacity>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <Search size={20} color="#94a3b8" />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search products..."
                    value={search}
                    onChangeText={setSearch}
                />
            </View>
            <FlatList
                data={products}
                renderItem={renderProduct}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.list}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 10, margin: 15, borderRadius: 10, borderWidth: 1, borderColor: '#e2e8f0' },
    searchInput: { marginLeft: 10, fontSize: 16, flex: 1 },
    list: { padding: 15 },
    card: { backgroundColor: '#fff', borderRadius: 15, marginBottom: 15, overflow: 'hidden', elevation: 2 },
    image: { width: '100%', height: 200 },
    info: { padding: 15 },
    productTitle: { fontSize: 18, fontWeight: '600' },
    price: { fontSize: 16, fontWeight: 'bold', color: '#2563eb', marginTop: 5 },
    heart: { position: 'absolute', top: 10, right: 10, backgroundColor: '#fff', padding: 8, borderRadius: 20 }
});

export default HomeScreen;
