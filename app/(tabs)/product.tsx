import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CartItem {
  productId: string;
  name: string;
  quantity: number;
}

const SAMPLE_PRODUCTS = [
  { id: 'a1', name: 'Laptop Gaming'},
  { id: 'a2', name: 'iPhone 15 Pro'},
  { id: 'a3', name: 'AirPods Pro'},
  { id: 'a4', name: 'MacBook Air'},
];

export default function ProductScreen() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const storedCart = await AsyncStorage.getItem('cart');
      if (storedCart !== null) {
        const parsedCart = JSON.parse(storedCart);
        setCart(parsedCart);
      }
    } catch (error) {
      console.error('Lỗi khi load giỏ hàng:', error);
    }
  };

  const saveCart = async (newCart: CartItem[]) => {
    try {
      await AsyncStorage.setItem('cart', JSON.stringify(newCart));
    } catch (error) {
      console.error('Lỗi khi lưu giỏ hàng:', error);
    }
  };

  const addToCart = async (product: { id: string; name: string }) => {
    try {
      const currentCart = [...cart];
      
      const existingItemIndex = currentCart.findIndex(item => item.productId === product.id);
      
      if (existingItemIndex !== -1) {
        currentCart[existingItemIndex].quantity += 1;
        Alert.alert('Thành công', `Đã tăng số lượng ${product.name} trong giỏ hàng!`);
      } else {
        const newItem: CartItem = {
          productId: product.id,
          name: product.name,
          quantity: 1
        };
        currentCart.push(newItem);
        Alert.alert('Thành công', `Đã thêm ${product.name} vào giỏ hàng!`);
      }
      
      setCart(currentCart);
      await saveCart(currentCart);
      
    } catch (error) {
      console.error('Lỗi khi thêm vào giỏ hàng:', error);
      Alert.alert('Lỗi', 'Không thể thêm sản phẩm vào giỏ hàng!');
    }
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getProductQuantity = (productId: string) => {
    const item = cart.find(item => item.productId === productId);
    return item ? item.quantity : 0;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sản phẩm</Text>
      
      <View style={styles.cartInfo}>
        <Text style={styles.cartText}>
          Giỏ hàng: {getTotalItems()} sản phẩm
        </Text>
      </View>

      <View style={styles.productsList}>
        {SAMPLE_PRODUCTS.map((product) => (
          <View key={product.id} style={styles.productCard}>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{product.name}</Text>
              {getProductQuantity(product.id) > 0 && (
                <Text style={styles.quantityText}>
                  Trong giỏ: {getProductQuantity(product.id)}
                </Text>
              )}
            </View>
            
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => addToCart(product)}
            >
              <Text style={styles.addButtonText}>Thêm vào giỏ</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  cartInfo: {
    padding: 15,
    marginBottom: 20,
    alignItems: 'baseline',
  },
  cartText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  productsList: {
    flex: 1,
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  productInfo: {
    flex: 1,
    marginRight: 15,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  quantityText: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  addButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
