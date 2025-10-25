import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, typography, spacing } from '../constants/colors';

const SensorCategory = ({ title, sensors, onSensorPress }) => {
  const [expanded, setExpanded] = useState(true);
  
  const availableCount = sensors.filter(s => s.available).length;
  
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.header}
        onPress={() => setExpanded(!expanded)}
      >
        <Text style={styles.title}>{title}</Text>
        <View style={styles.headerRight}>
          <Text style={styles.count}>
            {availableCount}/{sensors.length}
          </Text>
          <Text style={styles.chevron}>{expanded ? '▼' : '▶'}</Text>
        </View>
      </TouchableOpacity>
      
      {expanded && (
        <View style={styles.content}>
          {sensors.map((sensor) => (
            <TouchableOpacity
              key={sensor.id}
              style={styles.sensorItem}
              onPress={() => onSensorPress(sensor)}
            >
              <View style={styles.sensorLeft}>
                <Text style={styles.icon}>{sensor.icon}</Text>
                <Text style={[
                  styles.sensorName,
                  !sensor.available && styles.unavailableText
                ]}>
                  {sensor.name}
                </Text>
              </View>
              
              <View style={styles.sensorRight}>
                <Text style={[
                  styles.status,
                  { color: sensor.available ? colors.success : colors.error }
                ]}>
                  {sensor.available ? '✓' : '✗'}
                </Text>
                <Text style={styles.arrow}>→</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 12,
    marginVertical: spacing.sm,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    ...typography.subheading,
    color: colors.text,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  count: {
    ...typography.caption,
    color: colors.textLight,
    marginRight: spacing.sm,
  },
  chevron: {
    fontSize: 12,
    color: colors.textLight,
  },
  content: {
    backgroundColor: colors.card,
  },
  sensorItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sensorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  sensorName: {
    ...typography.body,
    color: colors.text,
  },
  unavailableText: {
    color: colors.textLight,
  },
  sensorRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  status: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: spacing.xs,
  },
  arrow: {
    fontSize: 16,
    color: colors.textLight,
  },
});

export default SensorCategory;
