import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../constants/colors';
import { formatValue, normalizeValue, getValueColor } from '../utils/formatters';

const LiveDataDisplay = ({ data, axes, unit }) => {
  if (!data || Object.keys(data).length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.noData}>Waiting for sensor data...</Text>
      </View>
    );
  }

  const renderAxis = (axisName) => {
    const axisKey = axisName.toLowerCase();
    const value = data[axisKey];
    
    // For pedometer (steps)
    if (axisKey === 'steps') {
      return (
        <View key={axisName} style={styles.axisContainer}>
          <View style={styles.labelRow}>
            <Text style={styles.axisLabel}>{axisName}:</Text>
            <Text style={styles.value}>
              {value !== undefined && value !== null ? value : 0}
            </Text>
          </View>
          
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: '100%',
                  backgroundColor: colors.success,
                },
              ]}
            />
          </View>
        </View>
      );
    }

    // For light sensor (illuminance)
    if (axisKey === 'illuminance') {
      const normalizedValue = normalizeValue(value, 0, 1000);
      const barColor = getValueColor(value, 0, 1000);
      
      return (
        <View key={axisName} style={styles.axisContainer}>
          <View style={styles.labelRow}>
            <Text style={styles.axisLabel}>{axisName}:</Text>
            <Text style={styles.value}>
              {formatValue(value)} {unit}
            </Text>
          </View>
          
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: `${normalizedValue}%`,
                  backgroundColor: barColor,
                },
              ]}
            />
          </View>
        </View>
      );
    }

    // For GPS (latitude, longitude, altitude)
    if (axisKey === 'latitude' || axisKey === 'longitude' || axisKey === 'altitude') {
      return (
        <View key={axisName} style={styles.axisContainer}>
          <View style={styles.labelRow}>
            <Text style={styles.axisLabel}>{axisName}:</Text>
            <Text style={styles.value}>
              {formatValue(value, 6)} {axisKey === 'altitude' ? 'm' : '°'}
            </Text>
          </View>
          
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: '70%',
                  backgroundColor: colors.primary,
                },
              ]}
            />
          </View>
        </View>
      );
    }

    // For audio status
    if (axisKey === 'status' || axisKey === 'info') {
      return (
        <View key={axisName} style={styles.axisContainer}>
          <View style={styles.labelRow}>
            <Text style={styles.axisLabel}>{axisName}:</Text>
          </View>
          <Text style={styles.value}>{value || 'N/A'}</Text>
          
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: '100%',
                  backgroundColor: colors.success,
                },
              ]}
            />
          </View>
        </View>
      );
    }

    // For audio level (volume)
    if (axisKey === 'volume') {
      const normalizedValue = normalizeValue(value, 0, 120);
      const barColor = getValueColor(value, 0, 120);
      
      return (
        <View key={axisName} style={styles.axisContainer}>
          <View style={styles.labelRow}>
            <Text style={styles.axisLabel}>{axisName}:</Text>
            <Text style={styles.value}>
              {formatValue(value)} {unit}
            </Text>
          </View>
          
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: `${normalizedValue}%`,
                  backgroundColor: barColor,
                },
              ]}
            />
          </View>
        </View>
      );
    }

    // For camera info
    if (axisKey === 'info') {
      return (
        <View key={axisName} style={styles.axisContainer}>
          <View style={styles.labelRow}>
            <Text style={styles.axisLabel}>Camera Info:</Text>
          </View>
          <Text style={styles.value}>{value || 'No info'}</Text>
          
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: '100%',
                  backgroundColor: colors.primary,
                },
              ]}
            />
          </View>
        </View>
      );
    }

    // For biometric sensors (available status)
    if (axisKey === 'available') {
      return (
        <View key={axisName} style={styles.axisContainer}>
          <View style={styles.labelRow}>
            <Text style={styles.axisLabel}>Status:</Text>
            <Text style={styles.value}>{value || 'Unknown'}</Text>
          </View>
          
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: '100%',
                  backgroundColor: value === 'Enrolled' ? colors.success : colors.warning,
                },
              ]}
            />
          </View>
        </View>
      );
    }

    // For battery level
    if (axisKey === 'level' && typeof value === 'number') {
      const normalizedValue = normalizeValue(value, 0, 100);
      const barColor = value > 20 ? colors.success : value > 10 ? colors.warning : colors.accent;
      
      return (
        <View key={axisName} style={styles.axisContainer}>
          <View style={styles.labelRow}>
            <Text style={styles.axisLabel}>{axisName}:</Text>
            <Text style={styles.value}>
              {value}%
            </Text>
          </View>
          
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: `${normalizedValue}%`,
                  backgroundColor: barColor,
                },
              ]}
            />
          </View>
        </View>
      );
    }

    // For state, connected, details, type (string values)
    if (axisKey === 'state' || axisKey === 'connected' || axisKey === 'details' || 
        axisKey === 'type' || axisKey === 'lowpowermode') {
      return (
        <View key={axisName} style={styles.axisContainer}>
          <View style={styles.labelRow}>
            <Text style={styles.axisLabel}>{axisName}:</Text>
            <Text style={styles.value}>{value || 'N/A'}</Text>
          </View>
          
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: '100%',
                  backgroundColor: colors.primary,
                },
              ]}
            />
          </View>
        </View>
      );
    }

    // For shake intensity
    if (axisKey === 'intensity') {
      const normalizedValue = normalizeValue(value, 0, 10);
      const barColor = getValueColor(value, 0, 10);
      
      return (
        <View key={axisName} style={styles.axisContainer}>
          <View style={styles.labelRow}>
            <Text style={styles.axisLabel}>{axisName}:</Text>
            <Text style={styles.value}>
              {formatValue(value)}
            </Text>
          </View>
          
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: `${normalizedValue}%`,
                  backgroundColor: barColor,
                },
              ]}
            />
          </View>
        </View>
      );
    }

    // For device motion (special handling)
    if (axisKey === 'acceleration' || axisKey === 'rotation' || axisKey === 'orientation') {
      const displayValue = typeof value === 'object' ? 
        `X:${formatValue(value.x)} Y:${formatValue(value.y)} Z:${formatValue(value.z)}` :
        formatValue(value);
      
      return (
        <View key={axisName} style={styles.axisContainer}>
          <View style={styles.labelRow}>
            <Text style={styles.axisLabel}>{axisName}:</Text>
          </View>
          <Text style={styles.value}>{displayValue}</Text>
          
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: '80%',
                  backgroundColor: colors.primary,
                },
              ]}
            />
          </View>
        </View>
      );
    }

    // For pressure (barometer), handle differently
    if (axisKey === 'pressure') {
      const normalizedValue = normalizeValue(value, 900, 1100);
      const barColor = getValueColor(value, 900, 1100);
      
      return (
        <View key={axisName} style={styles.axisContainer}>
          <View style={styles.labelRow}>
            <Text style={styles.axisLabel}>{axisName}:</Text>
            <Text style={styles.value}>
              {formatValue(value)} {unit}
            </Text>
          </View>
          
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                {
                  width: `${normalizedValue}%`,
                  backgroundColor: barColor,
                },
              ]}
            />
          </View>
        </View>
      );
    }

    // Default handling for X, Y, Z axes
    const normalizedValue = normalizeValue(value);
    const barColor = getValueColor(value);

    return (
      <View key={axisName} style={styles.axisContainer}>
        <View style={styles.labelRow}>
          <Text style={styles.axisLabel}>{axisName}-Axis:</Text>
          <Text style={styles.value}>
            {formatValue(value)} {unit}
          </Text>
        </View>
        
        <View style={styles.progressBarContainer}>
          <View
            style={[
              styles.progressBar,
              {
                width: `${normalizedValue}%`,
                backgroundColor: barColor,
              },
            ]}
          />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {axes.map((axis) => renderAxis(axis))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: spacing.md,
    marginVertical: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  noData: {
    ...typography.body,
    color: colors.textLight,
    textAlign: 'center',
    paddingVertical: spacing.lg,
  },
  axisContainer: {
    marginBottom: spacing.md,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  axisLabel: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  value: {
    ...typography.data,
    color: colors.primary,
    fontWeight: 'bold',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: colors.background,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
});

export default LiveDataDisplay;
