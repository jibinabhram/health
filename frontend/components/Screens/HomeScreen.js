import React, { useState, useCallback } from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import useFilePicker from '../../hooks/useFilePicker';
import { styles } from '../../styles/AppStyles';

const HomeScreen = ({ onNavigate }) => {
  const { file, pickFile, setFile } = useFilePicker();
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const handleUpload = useCallback(async () => {
    if (!file) {
      setMessage('Please pick a simulated CSV file first.');
      return;
    }

    setUploading(true);
    setMessage(`Uploading ${file.name} and initiating processing...`);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setMessage('Data uploaded and processing initiated successfully!');
      setFile(null);
    } catch (error) {
      console.error('Upload Error:', error);
      setMessage(`Upload failed: ${error.message}. Check backend console.`);
    } finally {
      setUploading(false);
    }
  }, [file, setFile]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.screenContainer}>
        <Text style={styles.h1}>BLE/Wi-Fi Connection & Data Upload</Text>
        <View style={styles.cardLarge}>
          <Text style={styles.h2}>Device Connection & Data Input</Text>
          <View style={styles.statusRow}>
            <Feather name="alert-triangle" size={18} color="#ef4444" style={{ marginRight: 8 }} />
            <Text style={styles.statusText}>Status: Disconnected</Text>
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, uploading ? styles.disabledButton : null]}
            onPress={pickFile}
            disabled={uploading}
          >
            <Text style={styles.primaryButtonText}>
              {file ? `File Ready: ${file.name}` : 'Simulate Connect & Pick CSV'}
            </Text>
          </TouchableOpacity>

          {file && (
            <TouchableOpacity
              style={[styles.primaryButton, uploading ? styles.disabledButton : styles.uploadButton]}
              onPress={handleUpload}
              disabled={uploading}
            >
              {uploading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.primaryButtonText}>Upload & Process Data</Text>
              )}
            </TouchableOpacity>
          )}

          {message ? (
            <Text style={[styles.centerSmallText, message.includes('failed') ? styles.errorText : styles.infoText]}>
              {message}
            </Text>
          ) : null}
        </View>

        <TouchableOpacity onPress={() => onNavigate('Compare')} style={styles.gotoAnalytics}>
          <Text style={styles.gotoAnalyticsText}>Go to Analytics Screen →</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
