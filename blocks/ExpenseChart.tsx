import { PieChart } from "react-native-chart-kit";
import { Dimensions, View } from "react-native";

const screenWidth = Dimensions.get("window").width;

export default function ExpenseChart({ data }: { data: any[] }) {
  if (!data || data.length === 0) return null;

  return (
    <View>
      <PieChart
        data={data}
        width={screenWidth - 32}
        height={220}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
        chartConfig={{
          color: () => "#fff",
          labelColor: () => "#fff",
        }}
        hasLegend={true}
      />
    </View>
  );
}