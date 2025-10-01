import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function UserNameScreen() {
  const [name, setName] = useState('');
  const [savedName, setSavedName] = useState('');

  useEffect(() => {
    loadUserName();
  }, []);

  const loadUserName = async () => {
    try {
      const userName = await AsyncStorage.getItem('userName');
      if (userName !== null) {
        setSavedName(userName);
        setName(userName);
      }
    } catch (error) {
      console.error('Lỗi khi load tên:', error);
    }
  };

  const saveUserName = async () => {
    if (name.trim() === '') {
      Alert.alert('Thông báo', 'Vui lòng nhập tên!');
      return;
    }

    try {
      await AsyncStorage.setItem('userName', name);
      setSavedName(name);
      Alert.alert('Thành công', 'Đã lưu tên thành công!');
    } catch (error) {
      console.error('Lỗi khi lưu tên:', error);
      Alert.alert('Lỗi', 'Không thể lưu tên!');
    }
  };

  const forgetUser = async () => {
    try {
      await AsyncStorage.removeItem('userName');
      setSavedName('');
      setName('');
      Alert.alert('Thành công', 'Đã xóa thông tin người dùng!');
    } catch (error) {
      console.error('Lỗi khi xóa tên:', error);
      Alert.alert('Lỗi', 'Không thể xóa thông tin!');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quản lý tên người dùng</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Nhập tên của bạn"
        value={name}
        onChangeText={setName}
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={saveUserName}>
          <Text style={styles.buttonText}>Lưu</Text>
        </TouchableOpacity>

        {savedName ? (
          <TouchableOpacity style={styles.forgetButton} onPress={forgetUser}>
            <Text style={styles.forgetButtonText}>Quên tôi</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {savedName ? (
        <View style={styles.savedNameContainer}>
          <Text style={styles.savedNameLabel}>Chào mừng trở lại:</Text>
          <Text style={styles.savedNameText}>{savedName}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    marginBottom: 15,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    flex: 1,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  forgetButton: {
    backgroundColor: '#FF3B30',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    flex: 1,
  },
  forgetButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  savedNameContainer: {
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 5,
  },
  savedNameLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  savedNameText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
});
