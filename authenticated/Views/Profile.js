import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { getAuth, signOut } from 'firebase/auth';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { app } from '../../auth/Firebase';

export default function Profile({ navigation }) {
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const auth = getAuth(app);
                const firestore = getFirestore(app);
                const user = auth.currentUser;
                if (user) {
                    const userDoc = await getDoc(doc(firestore, 'users', user.uid));
                    if (userDoc.exists()) {
                        setUserData({ uid: user.uid, ...userDoc.data() });
                    } else {
                        setUserData({ uid: user.uid, name: user.displayName || 'No Name' });
                    }
                }
            } catch (error) {
                Alert.alert('Error', error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchUserData();
    }, []);

    const handleLogout = async () => {
        try {
            const auth = getAuth(app);
            await signOut(auth);
            navigation.reset({
                index: 0,
                routes: [{ name: 'Onboarding' }],
            });
        } catch (error) {
            Alert.alert('Logout Error', error.message);
        }
    };

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#6366f1" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Profile Photo */}
            <Image source={require('../../assets/icons/profile.png')} style={styles.profilePhoto} />

            {/* User Name and UID */}
            <Text style={styles.userName}>{userData?.name || 'No Name'}</Text>
            <Text style={styles.uid}>UID: {userData?.uid}</Text>

            {/* Buttons */}
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Account')}>
                    <Text style={styles.buttonText}>Account Settings</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('About')}>
                    <Text style={styles.buttonText}>About</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={handleLogout}>
                    <Text style={[styles.buttonText, { color: '#fff' }]}>Logout</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        backgroundColor: 'white',
        paddingTop: 60,
    },
    profilePhoto: {
        width: 110,
        height: 110,
        borderRadius: 55,
        marginBottom: 16,
        borderWidth: 3,
        borderColor: '#6366f1',
    },
    userName: {
        fontSize: 27,
        fontWeight: 700,
        color: '#222',
        marginBottom: 4,
    },
    uid: {
        fontSize: 14,
        fontWeight: '500',
        color: '#6f6f85ff',
        marginBottom: 28,
    },
    buttonContainer: {
        width: '80%',
        marginTop: 10,
    },
    button: {
        backgroundColor: '#eef2ff',
        paddingVertical: 14,
        borderRadius: 12,
        marginBottom: 16,
        alignItems: 'center',
        shadowColor: '#040514ff',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 2,
    },
    buttonText: {
        fontSize: 16,
        color: '#6c6c7eff',
        fontWeight: 'bold',
    },
    logoutButton: {
        backgroundColor: '#f87171',
    },
});