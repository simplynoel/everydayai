import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Touchable, TouchableOpacity } from 'react-native';
import LottieView from 'lottie-react-native';

export default function Loading() {

    return (
        <View style={styles.container}>
            <LottieView
                source={require('../animations/main.json')} // Path to your Lottie file
                autoPlay
                loop
                style={{ width: 200, height: 200 }} // Adjust size as needed
                resizeMode="contain"
                />
                <Text style={styles.text}>loading ngani</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 300,
        height: 320,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderTopEndRadius:150,
        borderBottomLeftRadius:150
    },
    text: {
        fontSize: 20,marginTop:-50
    }
});