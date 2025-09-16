import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
//animation
import Mascot from '../assets/animations/Mascot';

const Onboarding = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Logo or Illustration */}
      <View style={styles.logoContainer}>
        <Mascot style={styles.logo} />
      </View>
      {/* Welcome Text */}
      <Text style={styles.title}>Welcome to everyday (.) ai!</Text>
      <Text style={styles.subtitle}>
        Your everyday AI assistant. Get started by logging in or creating a new account.
      </Text>
      {/* Buttons */}
      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation && navigation.navigate('Login')}
        >
          <Text style={styles.loginButtonText}>Log In</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.signupButton}
          onPress={() => navigation && navigation.navigate('Signup')}
        >
          <Text style={styles.signupButtonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6366f1',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logoContainer: {
    backgroundColor: '#fff',
    borderRadius: 60,
    padding: 18,
    marginBottom: 24,
    elevation: 4,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  logo: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: '#e0e7ff',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 10,
  },
  buttonGroup: {
    width: '100%',
    alignItems: 'center',
  },
  loginButton: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 24,
    marginBottom: 16,
    width: '80%',
    alignItems: 'center',
    elevation: 2,
  },
  loginButtonText: {
    color: '#6366f1',
    fontWeight: 'bold',
    fontSize: 18,
  },
  signupButton: {
    backgroundColor: '#818cf8',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 24,
    width: '80%',
    alignItems: 'center',
    elevation: 2,
  },
  signupButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

export default Onboarding;