import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const PrivacyScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Privacy Policy</Text>
        <Text style={styles.text}>
          TELUS is committed to protecting your privacy. This Privacy Policy 
          outlines how we collect, use, and safeguard your personal information 
          in relation to the TELUS Rewards program. We adhere to all applicable 
          privacy laws and regulations.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4B286D',
    marginBottom: 16,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#2B2C32',
  },
});

export default PrivacyScreen;
