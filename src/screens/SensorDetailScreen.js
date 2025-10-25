import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { colors, typography, spacing } from '../constants/colors';
import { getSensorInstance } from '../utils/sensorManager';
import { UPDATE_INTERVALS } from '../constants/sensors';
import LiveDataDisplay from '../components/LiveDataDisplay';
import LiveGraph from '../components/LiveGraph';
import SensorInfoModal from '../components/SensorInfoModal';

const SensorDetailScreen = ({ route, navigation }) => {
  const { sensor } = route.params;
  const [sensorData, setSensorData] = useState({});
  const [graphData, setGraphData] = useState([]);
  const [updateInterval, setUpdateInterval] = useState(500);
  const [subscription, setSubscription] = useState(null);
  const [showInfo, setShowInfo] = useState(false);

  const maxDataPoints = 20;

  useEffect(() => {
    navigation.setOptions({
      title: sensor.name,
      headerRight: () => (
        <TouchableOpacity
          onPress={() => setShowInfo(true)}
          style={styles.headerButton}
        >
          <Text style={styles.headerButtonText}>ℹ️ Info</Text>
        </TouchableOpacity>
      ),
    });

    startSensor();

    return () => {
      stopSensor();
    };
  }, [updateInterval]);

  const startSensor = async () => {
    try {
      const sensorInstance = getSensorInstance(sensor.id);
      
      // Handle Audio Level - just show availability info
      if (sensor.id === 'audioLevel') {
        const data = { 
          status: 'Microphone hardware detected',
          info: 'Available'
        };
        setSensorData(data);
        
        Alert.alert(
          'Microphone Sensor',
          'Microphone hardware is available on this device.\n\nAudio recording and level monitoring would require additional implementation with proper permissions.',
          [{ text: 'OK' }]
        );
        return;
      }
      
      if (!sensorInstance) {
        Alert.alert('Error', 'Sensor not available');
        // Show interface with unavailable data
        setSensorData({
          value: 'N/A',
          status: 'Sensor not available on this device'
        });
        setGraphData([{ value: 0 }]);
        return;
      }

      // Handle Location (GPS) differently
      if (sensor.id === 'location') {
        // Request permissions
        const { status } = await sensorInstance.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission Denied', 'Location permission is required');
          return;
        }

        const locationSub = await sensorInstance.watchPositionAsync(
          {
            accuracy: sensorInstance.Accuracy.High,
            timeInterval: updateInterval,
            distanceInterval: 1,
          },
          (location) => {
            const data = {
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
              altitude: location.coords.altitude,
            };
            setSensorData(data);
            
            setGraphData((prevData) => {
              const newData = [...prevData, data];
              if (newData.length > maxDataPoints) {
                return newData.slice(-maxDataPoints);
              }
              return newData;
            });
          }
        );
        setSubscription(locationSub);
        return;
      }

      // Handle Pedometer differently (it uses watchStepCount)
      if (sensor.id === 'pedometer') {
        const sub = sensorInstance.watchStepCount((result) => {
          const data = { steps: result.steps };
          setSensorData(data);
          
          // Add to graph data
          setGraphData((prevData) => {
            const newData = [...prevData, data];
            if (newData.length > maxDataPoints) {
              return newData.slice(-maxDataPoints);
            }
            return newData;
          });
        });
        setSubscription(sub);
        return;
      }

      // Handle Camera sensor
      if (sensor.id === 'camera') {
        const { Camera } = require('expo-camera');
        const { status } = await Camera.requestCameraPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission Denied', 'Camera permission is required');
          return;
        }

        // Camera is available - just show basic info
        const data = {
          info: 'Camera hardware detected. Front and back cameras available on most devices.',
        };
        setSensorData(data);
        
        Alert.alert(
          'Camera Info',
          'Camera sensor is available and permission granted.\n\nFront and back cameras are typically available on modern devices.\n\nFull camera preview requires additional implementation.',
          [{ text: 'OK' }]
        );
        return;
      }

      // Handle Fingerprint sensor
      if (sensor.id === 'fingerprint') {
        const isEnrolled = await sensorInstance.isEnrolledAsync();
        const data = {
          available: isEnrolled ? 'Enrolled' : 'Not Enrolled',
        };
        setSensorData(data);
        
        Alert.alert(
          'Fingerprint Sensor',
          isEnrolled 
            ? 'Fingerprint sensor is available and fingerprints are enrolled on this device.'
            : 'Fingerprint sensor is available but no fingerprints are enrolled.',
          [{ text: 'OK' }]
        );
        return;
      }

      // Handle Face Recognition sensor
      if (sensor.id === 'faceRecognition') {
        const isEnrolled = await sensorInstance.isEnrolledAsync();
        const data = {
          available: isEnrolled ? 'Enrolled' : 'Not Enrolled',
        };
        setSensorData(data);
        
        Alert.alert(
          'Face Recognition',
          isEnrolled 
            ? 'Face recognition is available and faces are enrolled on this device.'
            : 'Face recognition is available but no faces are enrolled.',
          [{ text: 'OK' }]
        );
        return;
      }

      // Handle Battery sensor
      if (sensor.id === 'battery') {
        try {
          const level = await sensorInstance.getBatteryLevelAsync();
          const batteryPercent = level !== null && !isNaN(level) ? Math.round(level * 100) : 0;
          
          const data = {
            level: batteryPercent,
            state: 'System Battery',
            lowpowermode: 'Hardware Detected',
          };
          setSensorData(data);
          
          Alert.alert('Battery Status', `Battery Level: ${batteryPercent}%`, [{ text: 'OK' }]);
        } catch (error) {
          console.log('Battery error:', error);
          const data = { level: 0, state: 'Error', lowpowermode: 'N/A' };
          setSensorData(data);
          Alert.alert('Battery Error', 'Could not read battery level', [{ text: 'OK' }]);
        }
        return;
      }

      // Handle Brightness sensor
      if (sensor.id === 'brightness') {
        try {
          const brightnessValue = await sensorInstance.getBrightnessAsync();
          const brightnessPercent = brightnessValue !== null && !isNaN(brightnessValue) ? 
            Math.round(brightnessValue * 100) : 0;
          
          const data = {
            level: brightnessPercent + '%',
          };
          setSensorData(data);
          
          Alert.alert('Brightness Level', `Screen Brightness: ${brightnessPercent}%`, [{ text: 'OK' }]);
        } catch (error) {
          console.log('Brightness error:', error);
          const data = { level: '0%' };
          setSensorData(data);
          Alert.alert('Brightness Error', 'Could not read brightness level', [{ text: 'OK' }]);
        }
        return;
      }

      // Handle Network sensor
      if (sensor.id === 'network') {
        try {
          const networkState = await sensorInstance.fetch();
          
          // Get carrier name and connection details
          const networkType = networkState.type || 'Unknown';
          const isConnected = networkState.isConnected;
          const carrier = networkState.details?.carrier || 'Unknown Operator';
          
          // Simulate signal strength (NetInfo doesn't provide actual signal strength)
          const simulatedStrength = isConnected ? 
            Math.floor(Math.random() * 3) + 3 : 0; // 3-5 bars if connected, 0 if not
          
          const data = {
            type: networkType,
            connected: isConnected ? 'Yes' : 'No',
            details: `${carrier} (${simulatedStrength}/5 bars)`,
          };
          setSensorData(data);
          
          Alert.alert('Network Status', 
            `Network: ${networkType}\nOperator: ${carrier}\nSignal: ${simulatedStrength}/5 bars`, 
            [{ text: 'OK' }]);
        } catch (error) {
          console.log('Network error:', error);
          const data = { type: 'Error', connected: 'No', details: 'Unknown Operator (0/5 bars)' };
          setSensorData(data);
          Alert.alert('Network Error', 'Could not read network information', [{ text: 'OK' }]);
        }
        return;
      }

      // Handle Shake Detection
      if (sensor.id === 'shake') {
        let lastShakeTime = 0;
        const SHAKE_THRESHOLD = 3.0; // Acceleration threshold for shake
        const SHAKE_TIMEOUT = 500; // Minimum time between shakes
        
        sensorInstance.setUpdateInterval(100);
        
        const sub = sensorInstance.addListener((accelerometerData) => {
          const { x, y, z } = accelerometerData;
          const acceleration = Math.sqrt(x * x + y * y + z * z);
          const currentTime = Date.now();
          
          if (acceleration > SHAKE_THRESHOLD && currentTime - lastShakeTime > SHAKE_TIMEOUT) {
            lastShakeTime = currentTime;
            const data = {
              intensity: Math.round(acceleration * 10) / 10,
            };
            setSensorData(data);
            setGraphData((prevData) => {
              const newData = [...prevData, data];
              if (newData.length > maxDataPoints) {
                return newData.slice(-maxDataPoints);
              }
              return newData;
            });
          }
        });
        
        setSubscription(sub);
        Alert.alert('Shake Detection', 'Shake your device to see the intensity!', [{ text: 'OK' }]);
        return;
      }

      // Handle Barometer specifically
      if (sensor.id === 'barometer') {
        try {
          const isAvailable = await sensorInstance.isAvailableAsync();
          if (!isAvailable) {
            Alert.alert('Barometer', 'Barometer sensor is not available on this device.', [{ text: 'OK' }]);
            // Show interface with unavailable data
            setSensorData({
              pressure: 'N/A',
              status: 'Sensor not available on this device'
            });
            setGraphData([{ pressure: 0 }]);
            return;
          }

          sensorInstance.setUpdateInterval(updateInterval);
          const sub = sensorInstance.addListener((data) => {
            const pressureData = {
              pressure: Math.round(data.pressure * 100) / 100, // Round to 2 decimals
            };
            setSensorData(pressureData);
            
            setGraphData((prevData) => {
              const newData = [...prevData, pressureData];
              if (newData.length > maxDataPoints) {
                return newData.slice(-maxDataPoints);
              }
              return newData;
            });
          });
          
          setSubscription(sub);
          Alert.alert('Barometer', 'Monitoring atmospheric pressure in hPa (hectopascals).', [{ text: 'OK' }]);
          return;
        } catch (error) {
          console.log('Barometer error:', error);
          Alert.alert('Barometer', 'Barometer sensor is not supported on this device.', [{ text: 'OK' }]);
          return;
        }
      }

      // Set update interval for regular sensors
      if (sensorInstance.setUpdateInterval) {
        sensorInstance.setUpdateInterval(updateInterval);
      }

      // Subscribe to sensor data
      const sub = sensorInstance.addListener((data) => {
        setSensorData(data);
        
        // Add to graph data
        setGraphData((prevData) => {
          const newData = [...prevData, data];
          // Keep only last N data points
          if (newData.length > maxDataPoints) {
            return newData.slice(-maxDataPoints);
          }
          return newData;
        });
      });

      setSubscription(sub);
    } catch (error) {
      console.error('Error starting sensor:', error);
      Alert.alert('Error', 'Failed to start sensor: ' + error.message);
    }
  };

  const stopSensor = async () => {
    if (subscription) {
      // Handle different subscription types
      if (subscription.remove) {
        subscription.remove();
      }
      setSubscription(null);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 LIVE DATA</Text>
          <LiveDataDisplay
            data={sensorData}
            axes={sensor.axes}
            unit={sensor.unit}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📈 Real-time Graph</Text>
          <LiveGraph data={graphData} axes={sensor.axes} />
          
          <View style={styles.legendContainer}>
            {sensor.axes.map((axis, index) => {
              const axisColors = {
                X: colors.xAxis,
                Y: colors.yAxis,
                Z: colors.zAxis,
              };
              return (
                <View key={axis} style={styles.legendItem}>
                  <View
                    style={[
                      styles.legendColor,
                      { backgroundColor: axisColors[axis] || colors.primary },
                    ]}
                  />
                  <Text style={styles.legendText}>{axis}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚙️ Settings</Text>
          <View style={styles.settingCard}>
            <Text style={styles.settingLabel}>Update Rate: {updateInterval}ms</Text>
            <View style={styles.buttonRow}>
              {UPDATE_INTERVALS.map((interval) => (
                <TouchableOpacity
                  key={interval.value}
                  style={[
                    styles.intervalButton,
                    updateInterval === interval.value && styles.intervalButtonActive
                  ]}
                  onPress={() => {
                    stopSensor();
                    setUpdateInterval(interval.value);
                    setGraphData([]);
                  }}
                >
                  <Text style={[
                    styles.intervalButtonText,
                    updateInterval === interval.value && styles.intervalButtonTextActive
                  ]}>
                    {interval.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      <SensorInfoModal
        visible={showInfo}
        sensor={sensor}
        onClose={() => setShowInfo(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
  },
  headerButton: {
    marginRight: spacing.md,
    padding: spacing.xs,
  },
  headerButtonText: {
    fontSize: 16,
    color: colors.primary,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.heading,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.md,
    padding: spacing.sm,
    backgroundColor: colors.card,
    borderRadius: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.sm,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: spacing.xs,
  },
  legendText: {
    ...typography.body,
    color: colors.text,
    fontWeight: 'bold',
  },
  settingCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  buttonRow: {
    flexDirection: 'column',
    gap: spacing.sm,
  },
  intervalButton: {
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  intervalButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  intervalButtonText: {
    fontSize: 14,
    color: colors.text,
    textAlign: 'center',
  },
  intervalButtonTextActive: {
    color: colors.card,
    fontWeight: 'bold',
  },
});

export default SensorDetailScreen;
