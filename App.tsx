import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Header from './src/components/Header';
import HomePage from './src/screens/HomePage';
import HowItWorksScreen from './src/screens/HowItWorksScreen';
import FAQScreen from './src/screens/FAQScreen';
import WinnersScreen from './src/screens/WinnersScreen';
import AboutScreen from './src/screens/drawer/AboutScreen';
import PrivacyScreen from './src/screens/drawer/PrivacyScreen';
import TermsScreen from './src/screens/drawer/TermsScreen';
import 'react-native-gesture-handler';

const styles = StyleSheet.create({
  headerStyle: {
    backgroundColor: '#fff',
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: 0,
  },
});

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#4B286D',
        tabBarInactiveTintColor: '#666',
        tabBarStyle: {
          paddingBottom: 15,
          height: 70,
        },
        headerShown: false,
      }}>
      <Tab.Screen
        name="Home"
        component={HomePage}
        options={{
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <FontAwesome name="home" size={size} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="How It Works"
        component={HowItWorksScreen}
        options={{
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <FontAwesome name="question-circle" size={size} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="FAQ"
        component={FAQScreen}
        options={{
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <FontAwesome name="info-circle" size={size} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Winners"
        component={WinnersScreen}
        options={{
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <FontAwesome name="trophy" size={size} color={color} />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Drawer.Navigator
        screenOptions={{
          headerStyle: styles.headerStyle,
          headerTitle: () => <Header />,
        }}
      >
        <Drawer.Screen 
          name="Main" 
          component={TabNavigator}
          options={{ 
            headerShown: true,
            drawerLabel: 'Home',
            drawerIcon: ({ color, size }: { color: string; size: number }) => (
              <FontAwesome name="home" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen 
          name="About" 
          component={AboutScreen}
          options={{
            drawerIcon: ({ color, size }: { color: string; size: number }) => (
              <FontAwesome name="info-circle" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen 
          name="Privacy Policy" 
          component={PrivacyScreen}
          options={{
            drawerIcon: ({ color, size }: { color: string; size: number }) => (
              <FontAwesome name="shield" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen 
          name="Terms & Conditions" 
          component={TermsScreen}
          options={{
            drawerIcon: ({ color, size }: { color: string; size: number }) => (
              <FontAwesome name="file-text" size={size} color={color} />
            ),
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

export default App;
