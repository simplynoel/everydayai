import React, { useEffect, useState, useRef} from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, Image } from 'react-native';
//animation
import Main from '../../assets/animations/main';
import Loading from '../../assets/animations/Loading';
//SQLite
import * as SQLite from 'expo-sqlite';
//Groq
import Groq from "groq-sdk";
//import firebase
import { database } from '../../auth/Firebase';
import { set, ref, onValue } from 'firebase/database';
//groq api
import { GROQ_API_KEY } from '@env';

const groq = new Groq({ apiKey: GROQ_API_KEY });

export default function Search()  {
    const [number, setNumber] = useState(0);
    const [answer, setAnswer] = useState("");
    const [search, toSearch] = useState("");
    const [query, setQuery] = useState("");
    const [answers, setAnswers] = useState([]);
    const scrollViewRef = useRef(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const numberRef = ref(database, 'add/number');
        onValue(numberRef, (snapshot) => {
            const data = snapshot.val();
            setNumber(data);
        });
    }, [number]);

    useEffect(() => {
        makeDB_();
        loadMessages();
    }, []);

    const makeDB_ = async () => {     
        const db = await SQLite.openDatabaseAsync('databaseName');
        await db.execAsync(`
            PRAGMA journal_mode = WAL;
            CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                sender TEXT NOT NULL,
                message TEXT,
                datestamp TEXT
            );
        `);
    };

    const addMessage = async (message, sender) => {
        const db = await SQLite.openDatabaseAsync('databaseName');
        const datestamp = new Date().toISOString();
        const statement = await db.prepareAsync(
            'INSERT INTO messages (message, sender, datestamp) VALUES (?, ?, ?)',
        );
        try {
            await statement.executeAsync([message, sender, datestamp]);
        } catch (error) {
            console.error("Error inserting message:", error);
        } finally {
            await statement.finalizeAsync();
        }
        await loadMessages();
    };

    const ask = async () => {
        if (query.trim() !== "") {
            try {
                const chatCompletion = await getGroqChatCompletion("Your name is Everyday AI. Answer this: " + query + " but don't tell me who you are and in a rude manner like a bad boy.");
                const response = chatCompletion.choices[0]?.message?.content || "";
                setAnswer(response);
                await addMessage(query, "human");
                await addMessage(response, "bot");
                toSearch("");
                setQuery("");
            } catch (error) {
                alert("Error: " + error.message);
            }
        } else {
            alert("Please ask a valid question, okay!");
        }
    };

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

    const increment = () => {
        set(ref(database, 'add/' ), {
            number: number + 1
        });
    };

    const loadMessages = async () => {
        setLoading(true);
        const db = await SQLite.openDatabaseAsync('databaseName');
        const allRows = await db.getAllAsync('SELECT * FROM messages ORDER BY datestamp ASC');
        setAnswers(allRows);
        setLoading(false);
    };

    useEffect(() => {   
        if (scrollViewRef.current) {
            scrollViewRef.current.scrollToEnd({ animated: true });
        }
    }, []);

    return (
     <KeyboardAvoidingView
        style={{ flex: 1, backgroundColor: 'white' }}
        behavior={Platform.OS === 'ios'? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios'? 60 : 0}
    >
        <View style={styles.container}>
            <View style={styles.scroll}>
                <ScrollView
                    style={{ width: '95%', height: '100%' }}
                    ref={scrollViewRef}
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end' }}
                    onContentSizeChange={() => {
                        if (scrollViewRef.current) {
                            scrollViewRef.current.scrollToEnd({ animated: true });
                        }
                    }}
                >
                    <View style={styles.scrollable}>
                        {
                            answers.length > 0 ? (
                                answers.map((item, index) => {
                                    const isUser = item.sender === "human";
                                    return (
                                        <View
                                            key={index}
                                            style={{
                                                flexDirection: 'row',
                                                justifyContent: isUser ? 'flex-end' : 'flex-start',
                                                alignItems: 'center',
                                                marginBottom: 10,
                                                width: '100%',
                                            }}
                                        >
                                            {/* Bot avatar and message (left) */}
                                            {!isUser && (
                                                <>
                                                    <Image
                                                        source={require('../../assets/bot.jpg')}
                                                        style={{ width: 36, height: 36, borderRadius: 18, marginRight: 8 }}
                                                    />
                                                    <View style={{
                                                        backgroundColor: '#e3e3fa',
                                                        padding: 10,
                                                        borderRadius: 16,
                                                        maxWidth: '70%',
                                                        alignSelf: 'flex-start',
                                                    }}>
                                                        <Text style={{ fontSize: 14 }}>{item.message}</Text>
                                                        <Text style={{ fontSize: 10, color: 'grey', marginTop: 4 }}>{item.datestamp}</Text>
                                                    </View>
                                                </>
                                            )}
                                            {/* User message and avatar (right) */}
                                            {isUser && (
                                                <>
                                                    <View style={{
                                                        backgroundColor: '#d1e7ff',
                                                        padding: 10,
                                                        borderRadius: 16,
                                                        maxWidth: '70%',
                                                        alignSelf: 'flex-end',
                                                    }}>
                                                        <Text style={{ fontSize: 14 }}>{item.message}</Text>
                                                        <Text style={{ fontSize: 10, color: 'grey', marginTop: 4 }}>{item.datestamp}</Text>
                                                    </View>
                                                    <Image
                                                        source={require('../../assets/bot.jpg')}
                                                        style={{ width: 36, height: 36, borderRadius: 18, marginLeft: 8 }}
                                                    />
                                                </>
                                            )}
                                        </View>
                                    );
                                })
                            ) : (
                                <Text>No messages found.</Text>
                            )
                        }
                    </View>
                </ScrollView>
            </View>
            <View style={styles.search}>
                <View style={styles.searchCon}>
                    <TextInput
                        style={{
                            flex: 1,
                            minHeight: 40,
                            maxHeight: 100,
                            paddingHorizontal: 10,
                            backgroundColor: 'white',
                            borderRadius: 10,
                        }}
                        placeholder="Ask me anything..."
                        value={search}
                        onChangeText={(text) => {
                            toSearch(text);
                            setQuery(text);
                        }}
                        multiline
                    />          
                    <TouchableOpacity
                        onPress={ask}
                        style={{
                            marginLeft: 8,
                            paddingHorizontal: 20,
                            paddingVertical: 12,
                            backgroundColor: 'rgba(45, 45, 106, 1)',
                            borderRadius: 16,
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <Text style={{ color: 'white', fontWeight: 'bold' }}>Ask</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    </KeyboardAvoidingView>
    );
} 
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    scroll: {
        flex: 1,
        backgroundColor: 'rgba(247, 245, 251, 0.97)',
    },
    search: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        backgroundColor: '#f6f6fbff',
        borderTopWidth: 1,
        borderColor: '#eee',
    },
    searchCon: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#6366f1',
        borderRadius: 16,
        padding: 6, 
        marginBottom:120,
    },
});