import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// Firebase
import { database } from '../../auth/Firebase';
import { ref, onValue } from 'firebase/database';
//groq api
import Groq from "groq-sdk";
import { GROQ_API_KEY } from '@env';
//Mascot
import Mascot from '../../assets/animations/Mascot'

const groq = new Groq({ apiKey: GROQ_API_KEY });

export default function Dashboard() {
    const [globalSearchCount, setGlobalSearchCount] = useState(0);
    const [currentDateTime, setCurrentDateTime] = useState(new Date());
    const [query, setQuery] = useState("");
    const [answer, setAnswer] = useState([]);
    
    useEffect(() => { 
      ask();
    }, []);

    const ask = async () => {
            try {
                const chatCompletion = await getGroqChatCompletion("Your name is Everyday AI. Answer but don't tell me who you are and in a rude manner like a bad boy in a short but concise manner.");
                const response = chatCompletion.choices[0]?.message?.content || "";
                setAnswer(response);
            } catch (error) {
                alert("Error: " + error.message);
            }
    };

    useEffect(() => {
        // Listen for global search count changes
        const countRef = ref(database, 'add/number'); // <-- fix: get the number property
        const unsubscribe = onValue(countRef, (snapshot) => {
            const data = snapshot.val();
            setGlobalSearchCount(data || 0);
        });

        // Update current date and time every second
        const timer = setInterval(() => setCurrentDateTime(new Date()), 1000);

        return () => {
            unsubscribe();
            clearInterval(timer);
        };
    }, []);

    // Format date and time
    const formattedDate = currentDateTime.toLocaleDateString();
    const formattedTime = currentDateTime.toLocaleTimeString();

        async function getGroqChatCompletion(question) {
        return groq.chat.completions.create({
            messages: [
                {
                    role: "user",   
                    content: question
                },
            ],
            model: "llama-3.1-8b-instant", // Supported Groq model
        });
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Global Search Count</Text>
                <Text style={styles.cardNumber}>{globalSearchCount}</Text>
                <Text style={styles.cardDate}>{formattedDate} {formattedTime}</Text>
            </View>
           <TouchableOpacity onPress={() => { () => ask }}>
                <Mascot width={200} height={200} />
            </TouchableOpacity>
            <Text style={{ padding: 20, fontSize: 16, color: '#333', textAlign: 'center' }}>{answer}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        width: '100%',
        height: '90%',
        flexDirection: 'column',
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        backgroundColor: '#6366f1',
        borderRadius: 16,
        padding: 18,
        width: '90%',
        alignSelf: 'center',
        alignItems: 'center',
        shadowColor: '#9092ffff',
        shadowOffset: { width: 5, height: 20 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 8,
        marginBottom: 8,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#ffffffff',
        marginBottom: 6,
    },
    cardNumber: {
        fontSize: 60,
        fontWeight: 'bold',
        color: '#ffffffff',
        marginBottom: 4,
    },
    cardDate: {
        fontSize: 14,
        color: '#f5f5f5ff',
    },
});