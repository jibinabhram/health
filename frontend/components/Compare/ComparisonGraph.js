// components/Compare/ComparisonGraph.js
import React from 'react';
import { View, Text, ScrollView, Dimensions } from 'react-native';
import { VictoryChart, VictoryBar, VictoryAxis, VictoryTooltip, VictoryTheme } from 'victory-native';
import { styles } from '../../styles/AppStyles';

// CustomTooltip component (can be inlined or extracted)
const CustomTooltip = ({ datum, metricLabel, comparisonMode }) => {
  if (!datum) return null;
  const xLabel = comparisonMode === 'team' ? 'Player' : 'Match';
  return (
    <View style={styles.tooltip}>
      <Text style={styles.tooltipTitle}>{xLabel}: {datum.name}</Text>
      <Text style={styles.tooltipText}>
        {metricLabel}: <Text style={styles.tooltipValue}>{datum.value}</Text>
      </Text>
    </View>
  );
};

const ComparisonGraph = ({ chartData, metricLabel, comparisonMode }) => {
  const isTeamMode = comparisonMode === 'team';

  if (!chartData || chartData.length === 0) {
    return (
      <View style={styles.emptyGraph}>
        <Text style={styles.emptyGraphText}>Select {isTeamMode ? 'an event and players' : 'a player and events'} to display data.</Text>
      </View>
    );
  }

  const maxVal = Math.max(...chartData.map(d => d.value), 0);
  const domainMax = Math.ceil((maxVal * 1.1) / (maxVal > 1000 ? 500 : 50)) * (maxVal > 1000 ? 500 : 50);

  const getBarColor = (value, metric) => {
    if (metric.toLowerCase().includes('distance')) {
      if (value > 4500) return '#50bda1';
      if (value > 3500) return '#f4b000';
      return '#e65c55';
    }
    return '#4ade80';
  };

  const vData = chartData.map(d => ({
    x: d.name,
    y: d.value,
    name: d.name,
    sessionId: d.sessionId,
    podId: d.podId,
    fill: getBarColor(d.value, metricLabel),
    value: d.value,
  }));

  return (
    <ScrollView horizontal={true} contentContainerStyle={{ minWidth: '100%' }}>
      <View style={{ width: Math.max(Dimensions.get('window').width * 0.65 - 32, vData.length * 80), height: 320 }}>
        <VictoryChart
          domainPadding={{ x: 30, y: 20 }}
          theme={VictoryTheme.material}
          height={320}
          padding={{ top: 20, bottom: 80, left: 50, right: 40 }}
          domain={{ y: [0, domainMax] }}
        >
          <VictoryAxis
            style={{
              tickLabels: { angle: -30, fontSize: 10, padding: 12 },
              grid: { stroke: '#f0f0f0' },
            }}
          />
          <VictoryAxis dependentAxis
            tickFormat={(t) => `${t}`}
            style={{
              tickLabels: { fontSize: 10 },
              grid: { stroke: '#f0f0f0' },
            }}
            domain={[0, domainMax]}
          />
          <VictoryBar
            data={vData}
            x="x"
            y="y"
            barWidth={20}
            style={{
              data: {
                fill: ({ datum }) => datum.fill,
                fillOpacity: 1,
                strokeWidth: 0,
              },
            }}
            labels={({ datum }) => `${datum.y}`}
            labelComponent={<VictoryTooltip renderInPortal={false} cornerRadius={6} flyoutStyle={{ fill: 'white', stroke: '#e5e7eb' }} />}
          />
        </VictoryChart>

        {metricLabel.toLowerCase().includes('distance') && (
          <View style={styles.legendRow}>
            <View style={styles.legendItem}><View style={[styles.legendDot, { backgroundColor: '#50bda1' }]} /><Text style={styles.legendText}> Excellent ({'>'}4500m)</Text></View>
            <View style={styles.legendItem}><View style={[styles.legendDot, { backgroundColor: '#f4b000' }]} /><Text style={styles.legendText}> Good (3500-4500m)</Text></View>
            <View style={styles.legendItem}><View style={[styles.legendDot, { backgroundColor: '#e65c55' }]} /><Text style={styles.legendText}> Low ({'<'}3500m)</Text></View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default ComparisonGraph;