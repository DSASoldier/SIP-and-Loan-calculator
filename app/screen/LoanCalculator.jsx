import Slider from '@react-native-community/slider';
import React, { useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';

export default function LoanCalculator() {
  
  const [loanAmount,setLoanAmount] = useState(10000);
  const [annualRate,setAnnualRate] = useState(12);
  const [tenureYears,setTenureYear] = useState(10);

  const P = loanAmount;
  const r = annualRate / 12 / 100; // monthly interest rate
  const n = tenureYears * 12; // total months

  // EMI Formula
  const EMI = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

  const totalPayment = EMI * n;
  const totalInterest = totalPayment - P;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Loan EMI Calculator</Text>
            <View style={styles.mainContainer}>
                <Text style={styles.label}>Loan Amount</Text>
                
                <TextInput
                    style={styles.input}
                    value={loanAmount}
                    onChangeText={setLoanAmount}
                    keyboardType="numeric"
                    placeholder="₹ 10,000"
                />

                <Text style={styles.label}>Interest Rate</Text>
                <View style={styles.sliderWrapper}>
                    <Text style={styles.dropdown}> {Math.ceil(annualRate)} %</Text>

                    <Slider
                      style={{ width: 300, height: 40 }}
                      minimumValue={0}
                      maximumValue={20}
                      minimumTrackTintColor="#4476D9"
                      maximumTrackTintColor="#4476D9"
                      thumbTintColor="#4476D9"
                      value={Math.ceil(annualRate)}
                      onValueChange={setAnnualRate}
                    />

                </View>

                <Text style={styles.label}>Loan Tenure</Text>

                <View style={styles.sliderWrapper}>
                    
                    <Text style={styles.dropdown}> {tenureYears} Years </Text>

                    <Slider
                      style={{ width: 300, height: 40 }}
                      minimumValue={0}
                      maximumValue={20}
                      minimumTrackTintColor="#4476D9"
                      maximumTrackTintColor="#4476D9"
                      thumbTintColor="#4476D9"
                      value={tenureYears}
                      onValueChange={setTenureYear}
                    />

                </View> 

                <View style={styles.resultRow}>
                    <Text style={styles.resultLabel}>Monthly EMI</Text>
                    <Text style={styles.resultValue}>₹ {EMI.toLocaleString('en-IN')}</Text>
                </View>

                <View style={styles.resultRow}>
                    <Text style={styles.resultLabel}>Total Interest</Text>
                    <Text style={styles.resultValue}>₹ {totalInterest.toLocaleString('en-IN')}</Text>
                </View>

                <View style={styles.resultRow}>
                    <Text style={styles.resultLabel}>Total Payment</Text>
                    <Text style={styles.resultValue}>₹ {totalPayment.toLocaleString('en-IN')}</Text>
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
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
    color:'white'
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
    padding:20
  }
});