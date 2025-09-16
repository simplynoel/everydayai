import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Touchable, TouchableOpacity } from 'react-native';
//screens
import Dashboard from './Views/Dashboard';
import Search from './Views/Search';
import Profile from './Views/Profile';
import Welp from './Test/Test';
//firebase
import database from '../auth/Firebase';
//photos
import { Image } from 'react-native';

export default function Screen() {

    const [active, setActive] = useState("1");
    
    useEffect(()=>{
        console.log(active);
    },[active])

    return (
        <View style={styles.container}>
            <View style={styles.welcome}>
                <View style={styles.header}>
                    <Text style={styles.banner}>everyday.ai</Text>
                </View>
                <View style={{width:"100%",height:"80%",backgroundColor:'transparent'}}>
                    {
                       active === "1" && <Dashboard /> 
                    }
                                        {
                       active === "2" && <Search /> 
                    }
                                        {
                       active === "3" && <Profile /> 
                    }
                </View>
                <View style={styles.scroll}>
                    <TouchableOpacity onPress={()=> setActive("1")}>
                        <View style={styles.buttons}>
                            <Image source={require('../assets/icons/dashboard.png')} style={{width:30,height:30,marginBottom:5}} />
                            <Text style={{color:'grey',fontSize:12,fontWeight:700}}>Dashboard</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=> setActive("2")}>
                        <View style={styles.buttons}>
                            <Image source={require('../assets/icons/ai.png')} style={{width:30,height:30,marginBottom:5}} />
                            <Text style={{color:'grey',fontSize:12,fontWeight:700}}>Search</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=> setActive("3")}>
                        <View style={styles.buttons}>
                            <Image source={require('../assets/icons/profile.png')} style={{width:30,height:30,marginBottom:5}} />
                            <Text style={{color:'grey',fontSize:12,fontWeight:700}}>Profile</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    text: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    welcome: {
        width: '100%',
        height: '92%',
        backgroundColor: 'rgb(255, 255, 255)',
        alignItems:'center',
        justifyContent: 'center',
        overflow:'hidden'
    },
    scroll:{
        width:'100%',
        height:'8%',
        backgroundColor: 'rgba(255, 255, 255, 0.97)',
        display: 'flex',
        alignItems:'center',
        justifyContent:'space-evenly',
        flexDirection:"row",
        elevation:4,
        boxShadow: "0 2px 4px rgba(29, 128, 234, 0.33)",
    },
    buttons: {
        width: 100,
        height: 50,
        backgroundColor:'transparent',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection:'column'
    },
    header: {
        width: "100%",
        height:'8%',
        backgroundColor: 'rgba(74, 106, 249, 0.97)',
        elevation:10,
        shadowColor:'rgb(104, 19, 232)',
        borderBottomWidth:.19,
        borderBottomColor:'lightgrey',
        alignItems:'center',
        justifyContent:'center'
    },
    banner: {
        fontSize:22,
        color:"white",
        fontWeight:700
    }
});