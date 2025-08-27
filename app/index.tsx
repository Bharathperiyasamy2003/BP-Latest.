import React from 'react'
import { Button, ScrollView, StyleSheet, Text, View, Image, Alert, Pressable } from 'react-native'
import { GestureHandlerRootView, TextInput } from 'react-native-gesture-handler'
import { useState } from 'react'
import PasswordInput from './screens/components/password'
import { useRouter } from 'expo-router'
  
const index = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [text, setText] = useState('name');
  const router = useRouter();

  const handleLogin = () => {
    if (username === "admin" && password === "12345") {
      router.push("/HomeScreen"); // ✅ navigate to home
    } else {
      Alert.alert("Login Failed", "Invalid username or password");
    }
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ScrollView style={styles.back}>
        <View style={styles.division}>
          <Image 
          source={require('../assets/images/BookBee Logo.png')} 
          style={{width:75,height:75,alignSelf:'center',marginBottom:10}}/>

          <Text style={styles.head}>Welcome to MY APP</Text>
          <Text style={styles.para}>Login to Enjoy the Primium Features</Text>
          <Text style={styles.para}>Please enter the username and password provided by your admin</Text>

          <Text style={styles.text}>User Name:</Text>
          <TextInput 
            placeholder="Enter Your UserName" 
            value={username}
            onChangeText={setUsername}
            style={styles.container}/>

          <Text style={styles.text}>Password:</Text>
          <PasswordInput 
            placeholder='Enter Your Password'
            value={password}
            onChangeText={setPassword}
          />
          <View style={styles.button}>
            <Button title='Log in' onPress={handleLogin}/>
          </View>

          <View style={styles.contact}>
          <Text style={styles.pow}>For More Details Contact:</Text>
          <Text style={styles.rooster}>roosterschool.in</Text>
          </View>

          <View style={styles.powered}>
          <Text style={styles.pow}>Powered by </Text>
          <Text style={styles.font}>Rooster Academy</Text>
          </View>
        </View>
      </ScrollView>
    </GestureHandlerRootView>
  )
}

export default index

const styles = StyleSheet.create({
  container:{
    borderWidth:1,
    borderColor:'black',
    padding:10,
    margin:10,
    borderRadius:5
  },
  division:{
    margin:100,
    padding:10,
    borderWidth:1,
    borderColor:'black',
    backgroundColor:'#ffffffff',
    width:'75%',
    alignSelf:'center',
    borderRadius:10
  },
  head:{
    color:'#0c0131ff',
    fontSize:20,
    fontWeight:'bold',
    textAlign:'center',
    marginBottom:10,
    fontFamily:'times new roman'
  },
  para:{
    textAlign:'center',
    marginBottom:10,
    fontFamily:'times new roman'
  },
back:{
  backgroundColor:'#e6f5f7ff',
},
  button:{
    padding:10,
    width:'40%',
    alignSelf:'center'
  },
  text:{
    fontFamily:'times new roman',
    fontWeight:'bold',
  },
  contact:{
    marginTop:2,
    alignSelf:'center',
    flexDirection:'row'
  },
  powered:{
    marginTop:10,
    alignSelf:'center',
    flexDirection:'row',
    verticalAlign:'middle',
    textAlign:'center'
  },
  font:{
    fontWeight:'bold',
    textAlign:'center',
    marginBottom:10,
    fontFamily:'times new roman',
    // fontSize:160
  },
  pow:{
    //fontWeight:'bold',
    textAlign:'center',
    marginBottom:10,
    fontFamily:'times new roman'
  },
  rooster:{
    color:'#4918eaff',
  }
})