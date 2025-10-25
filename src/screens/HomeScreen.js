import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { colors, typography, spacing } from '../constants/colors';
import { detectAllSensors, groupSensorsByCategory } from '../utils/sensorManager';
import SensorCategory from '../components/SensorCategory';

const HomeScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [groupedSensors, setGroupedSensors] = useState({});
  const [totalAvailable, setTotalAvailable] = useState(0);
  const [totalSensors, setTotalSensors] = useState(0);

  useEffect(() => {
    loadSensors();
  }, []);

  const loadSensors = async () => {
    try {
      setLoading(true);
      const availability = await detectAllSensors();
      const grouped = groupSensorsByCategory(availability);
      
      // Count totals
      let available = 0;
      let total = 0;
      Object.values(grouped).forEach(sensors => {
        total += sensors.length;
        available += sensors.filter(s => s.available).length;
      });
      
      setGroupedSensors(grouped);
      setTotalAvailable(available);
      setTotalSensors(total);
    } catch (error) {
      console.error('Error loading sensors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSensorPress = (sensor) => {
    navigation.navigate('SensorDetail', { sensor });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Detecting sensors...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.header}>
        <Text style={styles.title}>🔍 IoT Sensor Explorer</Text>
        <View style={styles.statsContainer}>
          <Text style={styles.stats}>
            📊 Available Sensors: {totalAvailable} / {totalSensors}
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {Object.entries(groupedSensors).map(([category, sensors]) => (
          <SensorCategory
            key={category}
            title={category}
            sensors={sensors}
            onSensorPress={handleSensorPress}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  loadingText: {
    ...typography.body,
    color: colors.textLight,
    marginTop: spacing.md,
  },
  header: {
    backgroundColor: colors.card,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  title: {
    ...typography.title,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  statsContainer: {
    alignItems: 'center',
  },
  stats: {
    ...typography.body,
    color: colors.textLight,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
  },
});

export default HomeScreen;
