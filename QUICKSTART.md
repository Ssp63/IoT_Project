# 🚀 Quick Start Guide

## Setup Complete! ✅

Your IoT Sensor Explorer app has been successfully set up with all the required files and dependencies.

## 📁 What Was Created

### Folders
- `src/navigation/` - Navigation configuration
- `src/screens/` - App screens (Home, Sensor Detail)
- `src/components/` - Reusable UI components
- `src/utils/` - Helper functions
- `src/constants/` - App configuration and data

### Files Created
1. **Navigation**
   - `AppNavigator.js` - Navigation setup

2. **Screens**
   - `HomeScreen.js` - Main dashboard with sensor list
   - `SensorDetailScreen.js` - Individual sensor view

3. **Components**
   - `SensorCategory.js` - Collapsible category sections
   - `SensorListItem.js` - Individual sensor items
   - `LiveDataDisplay.js` - Live data with progress bars
   - `LiveGraph.js` - Real-time charts
   - `SensorInfoModal.js` - Information popup

4. **Utils**
   - `sensorManager.js` - Sensor detection logic
   - `formatters.js` - Data formatting functions

5. **Constants**
   - `sensors.js` - Sensor metadata and configuration
   - `colors.js` - App theme and styling

## ▶️ How to Run

### Method 1: Using npm start (Recommended)
```bash
npm start
```
Then:
1. Scan the QR code with Expo Go app on your Android device
2. Wait for the app to load
3. Start exploring sensors!

### Method 2: Direct Android
```bash
npm run android
```
(Requires Android device connected via USB with USB debugging enabled)

## 📱 Testing on Device

1. Install **Expo Go** app from Play Store
2. Make sure your phone and computer are on the same WiFi network
3. Open Expo Go app
4. Scan the QR code from the terminal
5. App will load automatically

## 🎯 What You'll See

### Home Screen
- List of all sensors grouped by category
- Green ✓ for available sensors
- Red ✗ for unavailable sensors
- Tap any available sensor to view details

### Sensor Detail Screen
- Live sensor data with visual progress bars
- Real-time graph showing data over time
- Info button (ℹ️) to learn about the sensor
- Update rate selector (100ms - 2000ms)

## 🔧 Customization

### Change Update Intervals
Edit `src/constants/sensors.js`:
```javascript
export const UPDATE_INTERVALS = [
  { label: '100ms (Fast)', value: 100 },
  { label: '500ms (Normal)', value: 500 },
  // Add more intervals here
];
```

### Change Colors
Edit `src/constants/colors.js`:
```javascript
export const colors = {
  primary: '#4A90E2',  // Change to your color
  success: '#50C878',
  // ...
};
```

### Add New Sensor
1. Add sensor info in `src/constants/sensors.js`
2. Update `src/utils/sensorManager.js`
3. Import sensor from `expo-sensors`

## 🐛 Common Issues

### Issue: "Sensor not available"
**Solution:** The sensor may not exist on your device. This is normal - not all devices have all sensors.

### Issue: "Metro bundler error"
**Solution:** 
```bash
# Clear cache and restart
npx expo start -c
```

### Issue: "No data showing"
**Solution:**
- Make sure you're testing on a real device (not emulator)
- Grant all permissions when prompted
- Restart the app

### Issue: "Can't scan QR code"
**Solution:**
- Make sure both devices are on same WiFi
- Try typing the URL manually in Expo Go
- Check firewall settings

## 📚 Next Steps

Now that your app is running, you can:

1. **Test all sensors** - Walk through each sensor to see what data it provides
2. **Adjust update rates** - See how different rates affect the graph
3. **Learn about sensors** - Tap the info button on each sensor
4. **Move your device** - See how sensors respond to movement

## 💡 Tips

- Hold your phone still to see baseline sensor values
- Walk around to test the accelerometer and step counter
- Rotate your phone to see gyroscope and magnetometer changes
- Cover the phone to test the light sensor (if available)
- Use slower update rates to save battery

## 📞 Need Help?

If you encounter any issues:
1. Check the terminal for error messages
2. Make sure all dependencies are installed: `npm install`
3. Clear cache: `npx expo start -c`
4. Restart Metro bundler

## 🎉 You're All Set!

Your IoT Sensor Explorer app is ready to use. Start by running:
```bash
npm start
```

Happy exploring! 🚀
