import { useNavigation } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function Home() {

    const navigation = useNavigation();

    function navigationHandler(screen){

      console.log(screen)
       navigation.navigate(screen);
    }

    return <View style={styles.header}>
        <Text style={styles.text}>SIP & Loan Planner</Text>
        <View style={styles.calculator}>
            <View style={styles.container}>
              <Pressable style={[styles.container2]}
                onPress={navigationHandler.bind(this,'sip-calculator')}
                android_ripple={true}
                >
                <Image source={require('../assets/tranding-up.png')} style={{
                  alignSelf:'center'
                }} />

                <View>
                  <Text style={styles.text1}>SIP</Text>
                  <Text style={styles.text1}>Calculator</Text>
                </View>

              </Pressable>
              <Pressable style={styles.container2} onPress={navigationHandler.bind(this,'loan-calculator')}>

                <Image source={require('../assets/bank.png')} style={{
                  alignSelf:'center'
                }} />
                <View>
                  <Text style={styles.text1}>Loan EMI</Text>
                  <Text style={styles.text1}>Calculator</Text>
                </View>
              </Pressable>
            </View>
            <Image source={require('../assets/grow-image.png')} style={styles.image}/>
        </View>
    </View>
}

const styles = StyleSheet.create({
  text:{
    fontSize:50,
    color:'white',
    textAlign:'center',
    paddingTop:60,
    paddingBottom:40
  },
  header:{
    flex:1,
    backgroundColor:'#4476D9'
  },
  calculator:{
    flex:1,
    backgroundColor:'white',
    borderTopLeftRadius:20,
    borderTopRightRadius:20
  },
  container:{
    flexDirection:'row',
    gap:10,
    padding:40
  },
  text1:{
    fontSize:20,
    textAlign:'center'
  },
  container2:{
      backgroundColor:'#ffffffff',
      flex:1,
      elevation:2,
      padding:10,
      borderRadius:10
  },
  image:{
    width:'50%',
    height:'40%',
    alignSelf:'center',
    
  }
})