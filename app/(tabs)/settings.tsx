import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Switch, Text, TextInput, View } from 'react-native';

interface SettingsData {
  username: string;
  email: string;
  notificationsEnabled: boolean;
  darkMode: boolean;
}

export default function SettingsScreen() {
  const [settings, setSettings] = useState<SettingsData>({
    username: 'Guest',
    email: 'guest@gmail.com',
    notificationsEnabled: true,
    darkMode: false,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const storedSettings = await AsyncStorage.getItem('userSettings');
      if (storedSettings !== null) {
        const parsedSettings = JSON.parse(storedSettings);
        setSettings(parsedSettings);
      }
    } catch (error) {
      console.error('Lỗi khi load cài đặt:', error);
    }
  };

  const saveSettings = async (newSettings: SettingsData) => {
    try {
      await AsyncStorage.setItem('userSettings', JSON.stringify(newSettings));
    } catch (error) {
      console.error('Lỗi khi lưu cài đặt:', error);
    }
  };

  const updateSetting = (key: keyof SettingsData, value: string | boolean) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  return (
    <View style={[styles.container, settings.darkMode && styles.darkContainer]}>
      <Text style={[styles.title, settings.darkMode && styles.darkTitle]}>Cài đặt</Text>
      
      <View style={styles.section}>
        <Text style={[styles.label, settings.darkMode && styles.darkLabel]}>Tên hiển thị</Text>
        <TextInput
          style={[styles.input, settings.darkMode && styles.darkInput]}
          value={settings.username}
          onChangeText={(text) => updateSetting('username', text)}
          placeholder="Nhập tên hiển thị"
          placeholderTextColor={settings.darkMode ? '#999' : '#666'}
        />
      </View>

      <View style={[styles.separator, settings.darkMode && styles.darkSeparator]} />

      <View style={styles.section}>
        <Text style={[styles.label, settings.darkMode && styles.darkLabel]}>Email</Text>
        <TextInput
          style={[styles.input, settings.darkMode && styles.darkInput]}
          value={settings.email}
          onChangeText={(text) => updateSetting('email', text)}
          placeholder="Nhập email"
          placeholderTextColor={settings.darkMode ? '#999' : '#666'}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={[styles.separator, settings.darkMode && styles.darkSeparator]} />

      <View style={styles.section}>
        <Text style={[styles.label, settings.darkMode && styles.darkLabel]}>Chế độ ban đêm</Text>
        <Switch
          value={settings.darkMode}
          onValueChange={(value) => updateSetting('darkMode', value)}
          trackColor={{ 
            false: settings.darkMode ? '#555' : '#767577', 
            true: settings.darkMode ? '#007AFF' : '#81b0ff' 
          }}
          thumbColor={settings.darkMode ? '#fff' : '#f4f3f4'}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 30,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#000',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#000',
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
  },
  darkContainer: {
    backgroundColor: '#282c34',
  },
  darkTitle: {
    color: '#fff',
  },
  darkLabel: {
    color: '#fff',
  },
  darkInput: {
    backgroundColor: '#444',
    borderColor: '#666',
    color: '#fff',
  },
  darkSeparator: {
    backgroundColor: '#444',
  },
});
