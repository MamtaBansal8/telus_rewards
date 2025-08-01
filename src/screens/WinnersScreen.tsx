import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const WinnersScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Winners</Text>
      <Text style={styles.description}>
        See the latest winners of TELUS Rewards contests and promotions.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#4B286D',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
  },
});

export default WinnersScreen;
