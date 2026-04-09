import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GrowthChart from './screen/GrowthChart';
import Home from './screen/Home';
import LoanCalculator from './screen/LoanCalculator';
import SIPCalculator from './screen/SIPCalculator';

const Stack = createNativeStackNavigator();

export default function Index() {
  return (
      <Stack.Navigator screenOptions={{
        headerShown:false
      }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="loan-calculator" component={SIPCalculator} />
        <Stack.Screen name="sip-calculator" component={LoanCalculator} />
        <Stack.Screen name="growth-chart" component={GrowthChart} />
        
      </Stack.Navigator>
  );
}