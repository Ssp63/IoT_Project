# IoT Sensor Explorer App

A React Native mobile application built with Expo that helps users discover, explore, and understand all available sensors on their Android device with real-time data visualization.

## 📱 Features

### Core Features
- ✅ **Automatic Sensor Detection** - Detects all available sensors on the device
- ✅ **Live Data Display** - Real-time sensor readings with visual progress bars
- ✅ **Data Visualization** - Interactive line graphs showing sensor data over time
- ✅ **Sensor Information** - Educational content explaining each sensor

## 🎯 Supported Sensors

### Motion Sensors (3)
- Accelerometer
- Gyroscope
- Magnetometer

### Environment Sensors (1)
- Barometer (Pressure)

### Other Sensors (1)
- Pedometer (Step Counter)

## 📂 Project Structure

```
MyFirstApp/
├── App.js                          # Main entry point
├── package.json
├── src/
│   ├── navigation/
│   │   └── AppNavigator.js         # Navigation configuration
│   ├── screens/
│   │   ├── HomeScreen.js           # Sensor dashboard
│   │   └── SensorDetailScreen.js  # Individual sensor details
│   ├── components/
│   │   ├── SensorCategory.js      # Category section component
│   │   ├── SensorListItem.js      # Individual sensor list item
│   │   ├── LiveDataDisplay.js     # Live data with progress bars
│   │   ├── LiveGraph.js           # Real-time chart
│   │   └── SensorInfoModal.js     # Info popup modal
│   ├── utils/
│   │   ├── sensorManager.js       # Sensor detection logic
│   │   └── formatters.js          # Data formatting utilities
│   └── constants/
│       ├── sensors.js             # Sensor metadata
│       └── colors.js              # App theme
└── assets/
```

## 🛠️ Technology Stack

- **Framework:** React Native + Expo SDK 54
- **Navigation:** React Navigation (Stack Navigator)
- **Charts:** react-native-chart-kit
- **Sensors:** expo-sensors

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo Go app on your Android device

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Scan the QR code with Expo Go app on your Android device

## 📱 How to Use

1. **Home Screen**: View all available sensors grouped by category
2. **Tap on a sensor**: View live data, graphs, and details
3. **Info button**: Learn about the sensor's purpose and use cases
4. **Update Rate**: Adjust how frequently data updates (100ms - 2000ms)

## 🎨 Design System

### Colors
- Primary: #4A90E2 (Blue)
- Success: #50C878 (Green)
- Error: #FF6B6B (Red)
- Background: #F8F9FA (Light Gray)

### Typography
- Title: 24px, Bold
- Heading: 20px, Semi-bold
- Body: 14px, Regular

## 📦 Dependencies

```json
{
  "expo": "~54.0.0",
  "react": "19.1.0",
  "react-native": "0.81.5",
  "expo-sensors": "~15.0.7",
  "@react-navigation/native": "^6.1.x",
  "@react-navigation/stack": "^6.3.x",
  "react-native-chart-kit": "^6.12.0",
  "@react-native-picker/picker": "latest"
}
```

## 🔧 Configuration

Update intervals can be changed in `src/constants/sensors.js`:
```javascript
export const UPDATE_INTERVALS = [
  { label: '100ms (Fast)', value: 100 },
  { label: '500ms (Normal)', value: 500 },
  { label: '1000ms (Slow)', value: 1000 },
  { label: '2000ms (Very Slow)', value: 2000 },
];
```

## 📝 Adding New Sensors

To add a new sensor:

1. Add sensor definition in `src/constants/sensors.js`
2. Update `src/utils/sensorManager.js` to include detection logic
3. Import the sensor from `expo-sensors`

## 🐛 Troubleshooting

**Sensor not available:**
- Some sensors may not be available on all devices
- Check if the sensor is marked with ✗ on the home screen

**No data showing:**
- Make sure you've granted necessary permissions
- Restart the app
- Check if the device has the sensor (some emulators don't)

## 📄 License

This project is licensed under the 0BSD License.

## 👥 Contributors

Built as an IoT semester project.

## 🙏 Acknowledgments

- Expo team for the sensors API
- React Navigation for navigation system
- React Native Chart Kit for visualization
