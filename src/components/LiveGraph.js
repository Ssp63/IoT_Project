import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { colors, spacing } from '../constants/colors';

const LiveGraph = ({ data, axes }) => {
  const screenWidth = Dimensions.get('window').width - (spacing.md * 2);

  // Prepare data for chart
  const prepareChartData = () => {
    if (!data || data.length === 0) {
      return {
        labels: [],
        datasets: [],
      };
    }

    const labels = data.map((_, index) => '');
    const datasets = [];

    axes.forEach((axis, index) => {
      const axisKey = axis.toLowerCase();
      const axisData = data.map(item => {
        const value = item[axisKey];
        // Handle nested objects (like deviceMotion)
        if (typeof value === 'object' && value !== null) {
          return value.x || value.y || value.z || 0;
        }
        return value !== undefined && value !== null ? value : 0;
      });
      
      const axisColors = {
        x: colors.xAxis,
        y: colors.yAxis,
        z: colors.zAxis,
        steps: colors.success,
        pressure: colors.primary,
        illuminance: '#FFA726',
        latitude: '#FF6384',
        longitude: '#36A2EB',
        altitude: '#4BC0C0',
        volume: '#9966FF',
        acceleration: colors.xAxis,
        rotation: colors.yAxis,
        orientation: colors.zAxis,
      };

      datasets.push({
        data: axisData.length > 0 ? axisData : [0],
        color: (opacity = 1) => axisColors[axisKey] || colors.primary,
        strokeWidth: 2,
      });
    });

    return { labels, datasets };
  };

  const chartData = prepareChartData();

  if (!chartData.datasets.length) {
    return <View style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <LineChart
        data={chartData}
        width={screenWidth}
        height={220}
        chartConfig={{
          backgroundColor: colors.card,
          backgroundGradientFrom: colors.card,
          backgroundGradientTo: colors.card,
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(74, 144, 226, ${opacity})`,
          labelColor: (opacity = 1) => colors.textLight,
          style: {
            borderRadius: 16,
          },
          propsForDots: {
            r: '0',
          },
        }}
        bezier
        style={styles.chart}
        withInnerLines={true}
        withOuterLines={true}
        withVerticalLines={false}
        withHorizontalLines={true}
        withDots={false}
        withShadow={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 12,
    marginVertical: spacing.md,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  chart: {
    marginVertical: spacing.sm,
    borderRadius: 12,
  },
});

export default LiveGraph;
