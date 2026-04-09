import Slider from '@react-native-community/slider';
import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';

export default function LoanCalculator({navigation}) {
  
  const [monthlyInvestment, setMonthlyInvestment] = useState('10000');
  const [duration, setDuration] = useState('10');
  const [rate, setRate] = useState('12');
  
  const monthly = parseFloat(monthlyInvestment || 0);
  const years = parseFloat(duration);
  const interest = parseFloat(rate || 0);

  const n = years * 12;
  const r = interest / 12 / 100;

  const maturityAmount = monthly * (((Math.pow(1 + r, n) - 1) * (1 + r)) / r);
  const totalInvested = monthly * n;
  const estimatedReturns = maturityAmount - totalInvested;
  const [tempDuration, setTempDuration] = useState(duration);

  console.log(typeof duration);

  function clickHandler(){
    navigation.navigate('growth-chart')
  }
  return (
    <ScrollView style={styles.container}>

      <View style={styles.container2}>
        <Text style={styles.header}>SIP Calculator</Text>
              <View style={styles.mainContainer}>

                  <Text style={styles.label}>Monthly Investment</Text>
                  
                  <TextInput
                      style={styles.input}
                      onChangeText={setMonthlyInvestment}
                      keyboardType="number-pad"
                      placeholder="₹ 10,000"
                      value={monthlyInvestment}
                  />

                  <Text style={styles.label}>Investment Duration (Years)</Text>
                  
                  <View style={styles.sliderWrapper}>
                      
                      <View style={styles.dropdown}> 
                        
                        <TextInput 
                          style={{flex:1}} 
                          keyboardType='number-pad' 
                          onChangeText={setDuration} 
                          value={Math.ceil(parseInt(duration)).toString()} 
                        />
                        
                      </View>

                      <Slider
                        
                        style={{ width: 300, height: 40 }}
                        minimumValue={0}
                        maximumValue={20}
                        minimumTrackTintColor="#4476D9"
                        maximumTrackTintColor="#4476D9"
                        thumbTintColor="#4476D9"
                        value={Math.ceil(parseInt(duration))}
                        onValueChange={setTempDuration}
                        onSlidingComplete={setDuration}

                      />

                  </View>

                  <Text style={styles.label}>Expected Return Rate %</Text>
                  
                  <TextInput
                      style={styles.input}
                      value={rate}
                      onChangeText={setRate}
                      keyboardType="numeric"
                  />  

                  <View style={styles.resultRow}>
                      
                      <Text style={styles.resultLabel}>Total Invested</Text>

                      <Text style={styles.resultValue}>₹ {totalInvested.toLocaleString('en-IN')}</Text>

                  </View>

                  <View style={styles.resultRow}>
                      <Text style={styles.resultLabel}>Estimated Returns</Text>
                      <Text style={styles.resultValue}>₹ {estimatedReturns.toLocaleString('en-IN')}</Text>
                  </View>

                  <View style={styles.resultRow}>
                      <Text style={styles.resultLabel}>Maturity Amount</Text>
                      <Text style={styles.resultValue}>₹ {maturityAmount.toLocaleString('en-IN')}</Text>
                  </View>

                  <Pressable 
                    style={({pressed})=>[styles.growthChartButton,pressed ? styles.buttonPressed : styles.buttonNormal ]}
                    onPress={clickHandler}
                  >
                      <Text style={styles.growthChartText}>Growth Chart</Text>
                  </Pressable>
              </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    // padding: 20,
    paddingTop: Platform.OS === 'android' ? 50 : 70,
    backgroundColor: '#fff',
    backgroundColor:'#4476D9',
  },
  container2:{
    flex:1,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
    color:'white',
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    color: '#333',
    fontWeight: '600',
  }, 
  input: {
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    },
    sliderWrapper: {
      backgroundColor: '#f2f2f2',
      borderRadius: 10,
      padding: 12,
      marginBottom: 20,
    },
    dropdown: {
      fontSize: 16,
      fontWeight: '500',
      marginBottom: 8,
      // justifyContent:'center',
      flexDirection:'row',
      alignItems:'center'
    },
    durationInput2:{
      flex:1,
      backgroundColor:'blue'
    },
    slider: {
      width: '100%',
      height: 40,
    },
    resultRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginVertical: 8,
    },
    resultLabel: {
      fontSize: 16,
      color: '#555',
    },
    resultValue: {
      fontSize: 16,
      color: 'green',
      fontWeight: 'bold',
    },
    button: {
      backgroundColor: '#2E5FF7',
      paddingVertical: 15,
      borderRadius: 10,
      marginTop: 30,
    },
    buttonText: {
      color: '#fff',
      fontSize: 18,
      fontWeight: '600',
      textAlign: 'center',
    },
    mainContainer:{
      backgroundColor:'white',
      borderTopLeftRadius:30,
      borderTopRightRadius:30,
      padding:20,
    },
    durationInput:{
      width:'10%'
    },
    growthChartButton:{
      backgroundColor:'#2E5FF7',
      justifyContent:'center',
      alignItems:'center',
      padding:20,
      borderRadius:10,
      marginTop:20
    },
    growthChartText:{
      color:'white'
    },
    buttonPressed:{
      opacity:0.5
    },
    buttonNormal:{
      opacity:1
    }
});