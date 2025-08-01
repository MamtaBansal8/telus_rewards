import React from 'react';
import { StatusBar, StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem, DrawerContentComponentProps } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Header from './src/components/Header';
import HomePage from './src/screens/HomePage';
import HowItWorksScreen from './src/screens/HowItWorksScreen';
import { ScrollView } from 'react-native';
import FAQScreen from './src/screens/FAQScreen';
import WinnersScreen from './src/screens/WinnersScreen';
import AboutScreen from './src/screens/drawer/AboutScreen';
import PrivacyScreen from './src/screens/drawer/PrivacyScreen';
import TermsScreen from './src/screens/drawer/TermsScreen';
import LoginScreen from './src/screens/LoginScreen';
import CartScreen from './src/screens/CartScreen';
import 'react-native-gesture-handler';

interface NestedMenuItemProps {
  label: string;
  icon: string;
  onPress: () => void;
}

const NestedMenuItem = ({ label, icon, onPress }: NestedMenuItemProps) => (
  <TouchableOpacity
    style={[styles.drawerItemContainer, { paddingLeft: 66 }]}
    onPress={onPress}
  >
    <View style={styles.drawerItemIcon}>
      <FontAwesome name={icon} size={24} color="#4B286D" />
    </View>
    <Text style={styles.drawerItemText}>{label}</Text>
    <View style={styles.drawerItemChevron}>
      <FontAwesome name="chevron-right" size={16} color="#CCCCCC" />
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  headerStyle: {
    backgroundColor: '#fff',
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: 0,
  },
  drawerContent: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 0,
    marginHorizontal: 0,
  },
  drawerHeader: {
    backgroundColor: '#4B286D',
    marginHorizontal: -20,
    paddingVertical: 40,
    paddingHorizontal: 30,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerProfileIcon: {
    width: 70,
    height: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  headerRewardsText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'Arial',
  },
  headerLoginText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 16,
    marginTop: 4,
    fontFamily: 'Arial',
  },
  drawerItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  drawerItemIcon: {
    width: 50,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  drawerItemText: {
    flex: 1,
    color: '#2B2C32',
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'Arial',
  },
  drawerItemChevron: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const [expandedMenu, setExpandedMenu] = React.useState<string | null>(null);

  const toggleMenu = (menu: string) => {
    setExpandedMenu(expandedMenu === menu ? null : menu);
  };

  const renderNestedMenus = (parentMenu: string) => {
    switch (parentMenu) {
      case 'Mobility':
        return (
          <>
            <NestedMenuItem label="Shop" icon="shopping-cart" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Save" icon="tag" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Learn" icon="book" onPress={() => props.navigation.navigate(parentMenu)} />
          </>
        );
      case 'Internet':
        return (
          <>
            <NestedMenuItem label="Shop" icon="shopping-cart" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Learn" icon="book" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Manage" icon="cog" onPress={() => props.navigation.navigate(parentMenu)} />
          </>
        );
      case 'TV & Entertainment':
        return (
          <>
            <NestedMenuItem label="Explore Optik TV" icon="tv" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="What to Watch" icon="play-circle" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Explore Stream+" icon="play" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Explore Gaming" icon="gamepad" onPress={() => props.navigation.navigate(parentMenu)} />
          </>
        );
      case 'Security & Smart Home':
        return (
          <>
            <NestedMenuItem label="SmartEnergy" icon="bolt" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="SmartHome Security" icon="shield" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Online Security" icon="lock" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Custom Home" icon="home" onPress={() => props.navigation.navigate(parentMenu)} />
          </>
        );
      case 'Health':
        return (
          <>
            <NestedMenuItem label="Virtual Healthcare" icon="user-md" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Virtual Pet Care" icon="paw" onPress={() => props.navigation.navigate(parentMenu)} />
            <NestedMenuItem label="Virtual Pharmacy" icon="medkit" onPress={() => props.navigation.navigate(parentMenu)} />
          </>
        );
      default:
        return null;
    }
  };

  const hasNestedMenu = (routeName: string) => {
    return ['Mobility', 'Internet', 'TV & Entertainment', 'Security & Smart Home', 'Health'].includes(routeName);
  };

  const showChevron = (routeName: string) => {
    return hasNestedMenu(routeName) || (!['TELUS Rewards', 'Back to School Sale'].includes(routeName));
  };

  return (
    <DrawerContentScrollView 
      {...props} 
      style={styles.drawerContent}
      contentContainerStyle={{ paddingHorizontal: 0 }}
    >
      <View style={styles.drawerHeader}>
        <View style={styles.headerProfileIcon}>
          <FontAwesome name="user" size={30} color="#fff" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerRewardsText}>TELUS Rewards</Text>
          <TouchableOpacity onPress={() => props.navigation.navigate('Login')}>
            <Text style={styles.headerLoginText}>Log in / Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>
      {props.state.routes.map((route) => (
        <React.Fragment key={route.key}>
          <TouchableOpacity
            style={styles.drawerItemContainer}
            onPress={() => hasNestedMenu(route.name) ? toggleMenu(route.name) : props.navigation.navigate(route.name)}
          >
            <View style={styles.drawerItemIcon}>
              {getIcon(route.name)}
            </View>
            <Text style={styles.drawerItemText}>{route.name}</Text>
            {showChevron(route.name) && (
              <View style={styles.drawerItemChevron}>
                {hasNestedMenu(route.name) ? (
                  <FontAwesome 
                    name={expandedMenu === route.name ? "chevron-down" : "chevron-right"} 
                    size={16} 
                    color="#CCCCCC" 
                  />
                ) : (
                  <FontAwesome name="chevron-right" size={16} color="#CCCCCC" />
                )}
              </View>
            )}
          </TouchableOpacity>
          {expandedMenu === route.name && renderNestedMenus(route.name)}
        </React.Fragment>
      ))}
    </DrawerContentScrollView>
  );
}

function getIcon(routeName: string) {
  switch (routeName) {
    case 'Mobility':
      return <FontAwesome name="mobile" size={24} color="#4B286D" />;
    case 'Internet':
      return <FontAwesome name="wifi" size={24} color="#4B286D" />;
    case 'TV & Entertainment':
      return <FontAwesome name="television" size={24} color="#4B286D" />;
    case 'Security & Smart Home':
      return <FontAwesome name="lock" size={24} color="#4B286D" />;
    case 'Health':
      return <FontAwesome name="heartbeat" size={24} color="#4B286D" />;
    case 'TELUS Rewards':
      return <FontAwesome name="gift" size={24} color="#4B286D" />;
    case 'Back to School Sale':
      return <FontAwesome name="graduation-cap" size={24} color="#4B286D" />;
    default:
      return <FontAwesome name="circle" size={24} color="#4B286D" />;
  }
}

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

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

function DrawerNavigator() {
  return (
    <Drawer.Navigator
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          header: () => <Header />,
          drawerStyle: {
            backgroundColor: '#fff',
            paddingTop: 0,
            borderTopRightRadius: 20,
            borderBottomRightRadius: 20,
            overflow: 'hidden',
          },
        }}
      >
        <Drawer.Screen name="Mobility" component={TabNavigator} />
        <Drawer.Screen name="Internet" component={TabNavigator} />
        <Drawer.Screen name="TV & Entertainment" component={TabNavigator} />
        <Drawer.Screen name="Security & Smart Home" component={TabNavigator} />
        <Drawer.Screen name="Health" component={TabNavigator} />
        <Drawer.Screen name="TELUS Rewards" component={TabNavigator} />
        <Drawer.Screen name="Back to School Sale" component={TabNavigator} />
    </Drawer.Navigator>
  );
}

function App() {
  return (
    <NavigationContainer>
      <View style={{ flex: 1, backgroundColor: '#fff' }}>
        <StatusBar 
          barStyle="dark-content" 
          backgroundColor="#fff" 
          translucent={true}
        />
        <SafeAreaView style={{ flex: 1 }}>
          <Stack.Navigator>
            <Stack.Screen 
              name="Main" 
              component={DrawerNavigator} 
              options={{ headerShown: false }}
            />
            <Stack.Screen 
              name="Login" 
              component={LoginScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen 
              name="Cart" 
              component={CartScreen}
              options={{ headerShown: false }}
            />
          </Stack.Navigator>
        </SafeAreaView>
      </View>
    </NavigationContainer>
  );
}

export default App;
