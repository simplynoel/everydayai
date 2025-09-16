import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Touchable, TouchableOpacity } from 'react-native';
import LottieView from 'lottie-react-native';

export default function Main() {

    return (
        <View style={styles.container}>
            <LottieView
                source={require('../animations/main.json')} // Path to your Lottie file
                autoPlay
                loop
                style={{ width: 200, height: 200 }} // Adjust size as needed
                resizeMode="contain"
                />
                <Text>loading ngani</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 200,
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
});