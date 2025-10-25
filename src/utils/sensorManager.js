import { 
  Accelerometer, 
  Gyroscope, 
  Magnetometer, 
  Barometer, 
  Pedometer,
  LightSensor,
  DeviceMotion,
} from 'expo-sensors';
import * as Location from 'expo-location';
import { Audio } from 'expo-audio';
import * as LocalAuthentication from 'expo-local-authentication';
import { Camera } from 'expo-camera';
import * as Battery from 'expo-battery';
import * as Brightness from 'expo-brightness';
import NetInfo from '@react-native-community/netinfo';
import { SENSORS, SENSOR_CATEGORIES } from '../constants/sensors';

/**
 * Check if a sensor is available on the device
 */
export const checkSensorAvailability = async (sensorType) => {
  try {
    let sensor;
    switch (sensorType) {
      case 'accelerometer':
        sensor = Accelerometer;
        break;
      case 'gyroscope':
        sensor = Gyroscope;
        break;
      case 'magnetometer':
        sensor = Magnetometer;
        break;
      case 'barometer':
        // Properly check barometer availability
        try {
          const isAvailable = await Barometer.isAvailableAsync();
          return isAvailable;
        } catch (error) {
          console.log('Barometer check error:', error);
          return false;
        }
      case 'pedometer':
        sensor = Pedometer;
        break;
      case 'lightSensor':
        sensor = LightSensor;
        break;
      case 'deviceMotion':
        sensor = DeviceMotion;
        break;
      case 'location':
        // Location is available if we can ask for permissions
        try {
          const { canAskAgain } = await Location.getForegroundPermissionsAsync();
          return true; // Always show as available - we'll request permission when needed
        } catch (error) {
          return false;
        }
      case 'audioLevel':
        // Audio is available if we can ask for permissions
        try {
          return true; // Always show as available - we'll request permission when needed
        } catch (error) {
          return false;
        }

      case 'camera':
        // Camera is available on all modern devices
        try {
          return true; // Show as available, will request permission when opened
        } catch (error) {
          return false;
        }
      case 'fingerprint':
        // Check if device has biometric authentication hardware
        try {
          const hasHardware = await LocalAuthentication.hasHardwareAsync();
          console.log('Fingerprint - hasHardware:', hasHardware);
          
          if (!hasHardware) return false;
          
          const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
          console.log('Fingerprint - supportedTypes:', supportedTypes);
          console.log('Available auth types:', LocalAuthentication.AuthenticationType);
          
          // Check for fingerprint OR any biometric type (Android often reports as generic biometric)
          return supportedTypes.length > 0; // If any biometric is supported, show fingerprint as available
        } catch (error) {
          console.log('Fingerprint check error:', error);
          return false;
        }
      case 'faceRecognition':
        // Check if device has face recognition
        try {
          const hasHardware = await LocalAuthentication.hasHardwareAsync();
          console.log('Face - hasHardware:', hasHardware);
          
          if (!hasHardware) return false;
          
          const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
          console.log('Face - supportedTypes:', supportedTypes);
          
          // Check specifically for facial recognition
          return supportedTypes.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION);
        } catch (error) {
          console.log('Face recognition check error:', error);
          return false;
        }
      case 'battery':
        // Battery is always available
        try {
          await Battery.getBatteryLevelAsync();
          return true;
        } catch (error) {
          console.log('Battery check error:', error);
          return false;
        }
      case 'brightness':
        // Brightness is always available
        try {
          await Brightness.getBrightnessAsync();
          return true;
        } catch (error) {
          console.log('Brightness check error:', error);
          return false;
        }

      case 'network':
        // Network info is always available
        try {
          await NetInfo.fetch();
          return true;
        } catch (error) {
          console.log('Network check error:', error);
          return false;
        }
      case 'shake':
        // Shake detection uses accelerometer
        try {
          return await Accelerometer.isAvailableAsync();
        } catch (error) {
          console.log('Shake check error:', error);
          return false;
        }
      default:
        return false;
    }

    // Try to check availability
    if (sensor && sensor.isAvailableAsync) {
      return await sensor.isAvailableAsync();
    }
    
    // Fallback: assume available
    return true;
  } catch (error) {
    console.log(`Sensor ${sensorType} not available:`, error.message);
    return false;
  }
};

/**
 * Detect all available sensors on the device
 */
export const detectAllSensors = async () => {
  const availability = {};
  
  for (const key in SENSORS) {
    const sensor = SENSORS[key];
    availability[sensor.id] = await checkSensorAvailability(sensor.id);
  }
  
  return availability;
};

/**
 * Group sensors by category with availability
 */
export const groupSensorsByCategory = (availability) => {
  const grouped = {};
  
  for (const category in SENSOR_CATEGORIES) {
    grouped[SENSOR_CATEGORIES[category]] = [];
  }
  
  for (const key in SENSORS) {
    const sensor = SENSORS[key];
    const isAvailable = availability[sensor.id] || false;
    
    grouped[sensor.category].push({
      ...sensor,
      available: isAvailable,
    });
  }
  
  return grouped;
};

/**
 * Get sensor instance by ID
 */
export const getSensorInstance = (sensorId) => {
  switch (sensorId) {
    case 'accelerometer':
      return Accelerometer;
    case 'gyroscope':
      return Gyroscope;
    case 'magnetometer':
      return Magnetometer;
    case 'barometer':
      return Barometer;
    case 'pedometer':
      return Pedometer;
    case 'lightSensor':
      return LightSensor;
    case 'deviceMotion':
      return DeviceMotion;
    case 'location':
      return Location;
    case 'audioLevel':
      return Audio;
    case 'camera':
      return Camera;
    case 'fingerprint':
      return LocalAuthentication;
    case 'faceRecognition':
      return LocalAuthentication;
    case 'battery':
      return Battery;
    case 'brightness':
      return Brightness;
    case 'network':
      return NetInfo;
    case 'shake':
      return Accelerometer; // Shake uses accelerometer
    default:
      return null;
  }
};
