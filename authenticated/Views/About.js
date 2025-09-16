import React from 'react';
import { View, Text, StyleSheet, Image, Linking, TouchableOpacity } from 'react-native';

export default function About() {
  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        <Image
          source={require('../../assets/icons/creator.png')} // Replace with your avatar image
          style={styles.avatar}
        />
      </View>
      <Text style={styles.name}>Created by Noel O. Padrigon Jr</Text>
      <Text style={styles.role}>React Native Developer</Text>
      <Text style={styles.bio}>
        Hi! I'm Noel, the creator of Everyday.ai. I love building helpful, beautiful apps with React Native and AI. Thank you for using this app!
      </Text>
      <TouchableOpacity
        style={styles.linkButton}
        onPress={() => Linking.openURL('https://github.com/simplynoel')}
      >
        <Text style={styles.linkText}>Visit my GitHub</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.linkButton}
        onPress={() => Linking.openURL('mailto:noelpadrigonjr@gmail.com')}
      >
        <Text style={styles.linkText}>Contact Me</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6366f1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  avatar: {
    width: 210,
    height: 210,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: '#fff',
    marginTop:'-60',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    color: '#e0e7ff',
    marginBottom: 16,
  },
  bio: {
    fontSize: 15,
    color: '#e0e7ff',
    textAlign: 'center',
    marginBottom: 28,
    paddingHorizontal: 10,
  },
  linkButton: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 28,
    marginBottom: 12,
    elevation: 2,
  },
  linkText: {
    color: '#6366f1',
    fontWeight: 'bold',
    fontSize: 16,
  },
});