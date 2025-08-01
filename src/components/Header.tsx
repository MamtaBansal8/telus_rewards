import React from 'react';
import { StyleSheet, Image, View, TouchableOpacity } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#fff',
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: 0,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: 8,
    width: '100%',
  },
  logo: {
    width: 100,
    height: 28,
    resizeMode: 'contain',
  },
  cartIcon: {
    padding: 8,
  },
});

const Header = () => {
  return (
    <View style={styles.headerContainer}>
      <Image
        source={require('../assets/telus_logo.png')}
        style={styles.logo}
      />
      <TouchableOpacity style={styles.cartIcon} onPress={() => {}}>
        <FontAwesome name="shopping-cart" size={24} color="#4B286D" />
      </TouchableOpacity>
    </View>
  );
};

export default Header;
