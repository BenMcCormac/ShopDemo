/*
*   Browser Screen
*   Should be able to see available product
*   Should be able to addd the product to a basket inventory
*/

import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  Alert,
} from 'react-native';

import ProductItem from '../components/ProductItem';
import AddEditProduct from '../components/AddEditProduct';
import useProducts from '../hooks/useProducts';

export default function BrowserScreen() {
  const { products, loading, posting, fetchProducts} = useProducts();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

    try {
      const body = { name: name.trim(), price: price ? parsedPrice : undefined, description: description.trim(), image };
      if (editingId) {
        await updateProduct(editingId, body);
        setEditingId(null);
        Alert.alert('Success', 'Product updated');
      } else {
        await createProduct(body);
        Alert.alert('Success', 'Product added');
      }

      setName('');
      setPrice('');
      setDescription('');
      setImage(null);
    } catch (err) {
      Alert.alert('Error', String(err));
    }
  }

  function renderItem({ item }) {
    return <ProductItem item={item} onEdit={onEditPress} onDelete={deleteProduct} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Product Browser</Text>

      <Text style={styles.header}>Products</Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList data={products} keyExtractor={(item, idx) => item._id || item.id || String(idx)} renderItem={renderItem} ListEmptyComponent={<Text style={styles.empty}>No products found.</Text>} contentContainerStyle={products.length === 0 ? styles.emptyContainer : null} />
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 10,
    marginVertical: 6,
  },
  textArea: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  buttonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  spacer: { width: 12 },
  empty: { textAlign: 'center', color: '#666', marginTop: 20 },
  emptyContainer: { flex: 1, justifyContent: 'center' },
});
