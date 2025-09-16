import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { app } from '../../auth/Firebase';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import Onboarding from '../../unauthenticated/Onboarding';
import Login from '../../unauthenticated/Login';
import Signup from '../../unauthenticated/SignUp';
import Dashboard from './Dashboard';
import Search from './Search';
import Profile from './Profile';
import About from './About';
import Account from './Acount';

const Stack = createNativeStackNavigator();

function CustomHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Everyday.ai</Text>
    </View>
  );
}

function CustomNavBar({ navigation, route }) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.navBarContainer,
        {
          paddingBottom: insets.bottom > 0 ? insets.bottom : 12,
          shadowColor: '#6366f1',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
          elevation: 10,
        },
      ]}
    >
      <View style={styles.navBar}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Image source={require('../../assets/icons/dashboard.png')} style={{ width: 28, height: 28, tintColor: route.name === 'Dashboard' ? '#6366f1' : '#a5b4fc' }} />
          <Text style={route.name === 'Dashboard' ? styles.navButtonActive : styles.navButtonText}>
            Dashboard
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('Search')}
        >
          <Image source={require('../../assets/icons/ai.png')} style={{ width: 28, height: 28, tintColor: route.name === 'Search' ? '#6366f1' : '#a5b4fc' }} />

          <Text style={route.name === 'Search' ? styles.navButtonActive : styles.navButtonText}>
            Message
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('Profile')}
        >
          <Image source={require('../../assets/icons/profile.png')} style={{ width: 28, height: 28, tintColor: route.name === 'Profile' ? '#6366f1' : '#a5b4fc' }} />
          <Text style={route.name === 'Profile' ? styles.navButtonActive : styles.navButtonText}>
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function ScreenWithNav({ Component, navigation, route, isAuthenticated }) {
  return (
    <View style={{ flex: 1 }}>
      <CustomHeader />
      <View style={{ flex: 1 }}>
        <Component navigation={navigation} route={route} />
      </View>
      {isAuthenticated && <CustomNavBar navigation={navigation} route={route} />}
    </View>
  );
}

export default function AppNavigator() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = getAuth(app);
    const unsubscribe = onAuthStateChanged(auth, user => {
      setIsAuthenticated(!!user);
    });
    return unsubscribe;
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'none' }}>
        {!isAuthenticated ? (
          <>
            <Stack.Screen name="Onboarding" component={Onboarding} />
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Signup" component={Signup} />
          </>
        ) : (
          <>
            <Stack.Screen name="Dashboard">
              {props => <ScreenWithNav {...props} Component={Dashboard} isAuthenticated={isAuthenticated} />}
            </Stack.Screen>
            <Stack.Screen name="Search">
              {props => <ScreenWithNav {...props} Component={Search} isAuthenticated={isAuthenticated} />}
            </Stack.Screen>
            <Stack.Screen name="Profile">
              {props => <ScreenWithNav {...props} Component={Profile} isAuthenticated={isAuthenticated} />}
            </Stack.Screen>
            <Stack.Screen name="About">
              {props => <ScreenWithNav {...props} Component={About} isAuthenticated={isAuthenticated} />}
            </Stack.Screen>
            <Stack.Screen name="Account">
              {props => <ScreenWithNav {...props} Component={Account} isAuthenticated={isAuthenticated} />}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#6366f1',
    paddingTop: 48,
    paddingBottom: 18,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  navBarContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: Platform.OS === 'ios' ? 10 : 8,
    backgroundColor: '#fff',
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 2,
    borderRadius: 16,
  },
  navButtonText: {
    color: '#a5b4fc',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 2,
  },
  navButtonActive: {
    color: '#6366f1',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 2,
  },
});