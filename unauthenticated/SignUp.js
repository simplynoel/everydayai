import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { getAuth, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { app } from '../auth/Firebase'; // adjust path if needed
//Mascot
import Mascot from '../assets/animations/Mascot';  


export default function Signup({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    setLoading(true);
    try {
      const auth = getAuth(app);
      const firestore = getFirestore(app);
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Update display name
      await updateProfile(user, { displayName: name });

      // Save user data in Firestore with auth id as user id
      await setDoc(doc(firestore, 'users', user.uid), {
        uid: user.uid,
        name,
        email,
        createdAt: new Date().toISOString(),
      });

      setLoading(false);
      Alert.alert('Success', 'Account created!');
      navigation.navigate('Dashboard');
    } catch (error) {
      setLoading(false);
      Alert.alert('Signup Error', error.message);
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Mascot style={styles.logo} />

      {/* Title */}
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Sign up to get started</Text>

      {/* Name Input */}
      <TextInput
        style={styles.input}
        placeholder="Name"
        placeholderTextColor="#a5b4fc"
        value={name}
        onChangeText={setName}
      />

      {/* Email Input */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#a5b4fc"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* Password Input */}
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#a5b4fc"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {/* Signup Button */}
      <TouchableOpacity style={styles.signupButton} onPress={handleSignup} disabled={loading}>
        <Text style={styles.signupButtonText}>{loading ? 'Signing Up...' : 'Sign Up'}</Text>
      </TouchableOpacity>

      {/* Login Redirect */}
      <View style={styles.loginRow}>
        <Text style={styles.loginText}>Already have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginLink}> Log In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6366f1',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 24,
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#e0e7ff',
    marginBottom: 32,
    textAlign: 'center',
  },
  input: {
    width: '90%',
    backgroundColor: '#eef2ff',
    borderRadius: 16,
    padding: 14,
    fontSize: 16,
    color: '#222',
    marginBottom: 18,
  },
  signupButton: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    borderRadius: 24,
    width: '90%',
    alignItems: 'center',
    marginTop: 8,
    elevation: 2,
  },
  signupButtonText: {
    color: '#6366f1',
    fontWeight: 'bold',
    fontSize: 18,
  },
  loginRow: {
    flexDirection: 'row',
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginText: {
    color: '#e0e7ff',
    fontSize: 15,
  },
  loginLink: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});