import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert, ActivityIndicator, TextInput } from 'react-native';
import { getAuth, signOut, updateProfile, reauthenticateWithCredential, EmailAuthProvider, updatePassword } from 'firebase/auth';
import { getFirestore, doc, getDoc, updateDoc } from 'firebase/firestore';
import { app } from '../../auth/Firebase';

export default function Account({ navigation }) {
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    // Inputs for updating username and password
    const [newUsername, setNewUsername] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [updating, setUpdating] = useState(false);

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
                        setNewUsername(userDoc.data().name || '');
                    } else {
                        setUserData({ uid: user.uid, name: user.displayName || 'No Name' });
                        setNewUsername(user.displayName || '');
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

    const handleUpdate = async () => {
        if (!newUsername) {
            Alert.alert('Error', 'Username cannot be empty.');
            return;
        }
        if (newPassword || confirmPassword || currentPassword) {
            if (!currentPassword) {
                Alert.alert('Error', 'Enter your current password to change password.');
                return;
            }
            if (newPassword !== confirmPassword) {
                Alert.alert('Error', 'New passwords do not match.');
                return;
            }
            if (newPassword.length < 6) {
                Alert.alert('Error', 'Password must be at least 6 characters.');
                return;
            }
        }
        setUpdating(true);
        try {
            const auth = getAuth(app);
            const firestore = getFirestore(app);
            const user = auth.currentUser;

            // Update username in Auth and Firestore
            if (user.displayName !== newUsername) {
                await updateProfile(user, { displayName: newUsername });
                await updateDoc(doc(firestore, 'users', user.uid), { name: newUsername });
            }

            // Update password if fields are filled
            if (newPassword && currentPassword) {
                const credential = EmailAuthProvider.credential(user.email, currentPassword);
                await reauthenticateWithCredential(user, credential);
                await updatePassword(user, newPassword);
            }

            Alert.alert('Success', 'Profile updated!');
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
        } catch (error) {
            Alert.alert('Update Error', error.message);
        } finally {
            setUpdating(false);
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

            {/* Inputs for updating username and password */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Change Username"
                    value={newUsername}
                    onChangeText={setNewUsername}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Current Password"
                    value={currentPassword}
                    onChangeText={setCurrentPassword}
                    secureTextEntry
                />
                <TextInput
                    style={styles.input}
                    placeholder="New Password"
                    value={newPassword}
                    onChangeText={setNewPassword}
                    secureTextEntry
                />
                <TextInput
                    style={styles.input}
                    placeholder="Confirm New Password"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                />
                <TouchableOpacity
                    style={[styles.button, styles.updateButton]}
                    onPress={handleUpdate}
                    disabled={updating}
                >
                    <Text style={[styles.buttonText, { color: '#fff' }]}>
                        {updating ? 'Updating...' : 'Update'}
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Buttons */}
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Account Settings</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Design Customizations</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Creator')}>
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
        fontSize: 24,
        fontWeight: 'bold',
        color: '#222',
        marginBottom: 4,
    },
    uid: {
        fontSize: 14,
        color: '#6366f1',
        marginBottom: 18,
    },
    inputContainer: {
        width: '85%',
        marginBottom: 16,
    },
    input: {
        backgroundColor: '#eef2ff',
        borderRadius: 12,
        padding: 12,
        fontSize: 16,
        color: '#222',
        marginBottom: 10,
    },
    updateButton: {
        backgroundColor: '#6366f1',
        marginTop: 4,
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
        shadowColor: '#6366f1',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 2,
    },
    buttonText: {
        fontSize: 16,
        color: '#6366f1',
        fontWeight: 'bold',
    },
    logoutButton: {
        backgroundColor: '#f87171',
    },
});