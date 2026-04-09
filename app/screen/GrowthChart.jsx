import { Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";

export default function GrowthChart({route}){


    const calculateSIPGrowth = (monthlyInvestment, rate, years) => {
        const monthlyRate = rate / 12 / 100;
        const months = years * 12;

        let futureValue = 0;
        let data = [];

        for (let i = 1; i <= months; i++) {
            futureValue = futureValue * (1 + monthlyRate) + monthlyInvestment;

            if (i % 12 === 0) {
            data.push(Math.round(futureValue));
            }
        }

        return data;
    };
    
    const growthData = calculateSIPGrowth(5000, 12, 10);

    const screenWidth = Dimensions.get("window").width;

    return <LineChart
                data={{
                    labels: ["1Y", "2Y", "3Y", "4Y", "5Y"],
                    datasets: [
                    {
                        data: growthData,
                    },
                    ],
                }}
                width={screenWidth - 20}
                height={220}
                yAxisSuffix="₹"
                chartConfig={{
                    backgroundColor: "#ffffff",
                    backgroundGradientFrom: "#ffffff",
                    backgroundGradientTo: "#ffffff",
                    decimalPlaces: 0,
                    color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
                }}
                style={{
                    marginVertical: 8,
                    borderRadius: 10,
                }}
            />;
}