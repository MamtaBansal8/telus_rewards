import React from 'react';
import { StyleSheet, Image, View, TouchableOpacity, Platform, StatusBar } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  Main: undefined;
  Cart: undefined;
};

type HeaderNavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

console.log('StatusBar.currentHeight', StatusBar.currentHeight)

const STATUSBAR_HEIGHT = StatusBar.currentHeight==0?50:StatusBar.currentHeight;
const APPBAR_HEIGHT = Platform.OS === 'ios' ? 44 : 56;

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#fff',
    height: APPBAR_HEIGHT + (STATUSBAR_HEIGHT || 0),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: STATUSBAR_HEIGHT,
    width: '100%',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  logo: {
    width: 110,
    height: 50,
    resizeMode: 'contain',
  },
  iconContainer: {
    padding: 8,
  },
});

const Header = () => {
  const navigation = useNavigation<HeaderNavigationProp>();

  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity
        style={styles.iconContainer}
        onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      >
        <FontAwesome name="bars" size={24} color="#4B286D" />
      </TouchableOpacity>
      <Image
        source={require('../assets/telus_logo.png')}
        style={styles.logo}
      />
      <TouchableOpacity style={styles.iconContainer} onPress={() => navigation.navigate('Cart')}>
        <FontAwesome name="shopping-cart" size={24} color="#4B286D" />
      </TouchableOpacity>
    </View>
  );
};

export default Header;
