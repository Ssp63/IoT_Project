import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, typography, spacing } from '../constants/colors';

const SensorListItem = ({ sensor, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(sensor)}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{sensor.icon}</Text>
      </View>
      
      <View style={styles.textContainer}>
        <Text style={[styles.name, !sensor.available && styles.unavailableText]}>
          {sensor.name}
        </Text>
      </View>
      
      <View style={styles.statusContainer}>
        <Text style={[
          styles.status,
          { color: sensor.available ? colors.success : colors.error }
        ]}>
          {sensor.available ? '✓' : '✗'}
        </Text>
        <Text style={styles.arrow}>→</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconContainer: {
    width: 40,
    alignItems: 'center',
  },
  icon: {
    fontSize: 24,
  },
  textContainer: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  name: {
    ...typography.body,
    color: colors.text,
  },
  unavailableText: {
    color: colors.textLight,
  },
  statusContainer: {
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

export default SensorListItem;
