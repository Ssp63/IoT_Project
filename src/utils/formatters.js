/**
 * Format sensor value to specified decimal places
 */
export const formatValue = (value, decimals = 2) => {
  if (value === null || value === undefined || isNaN(value)) {
    return '-.--';
  }
  return value.toFixed(decimals);
};

/**
 * Format timestamp to readable time
 */
export const formatTime = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString();
};

/**
 * Normalize value to percentage for progress bar (0-100)
 */
export const normalizeValue = (value, min = -20, max = 20) => {
  if (value === null || value === undefined || isNaN(value)) {
    return 50;
  }
  
  // Clamp value between min and max
  const clampedValue = Math.max(min, Math.min(max, value));
  
  // Normalize to 0-100
  return ((clampedValue - min) / (max - min)) * 100;
};

/**
 * Get color based on value range
 */
export const getValueColor = (value, min = -20, max = 20) => {
  const normalized = normalizeValue(value, min, max);
  
  if (normalized < 33) return '#4BC0C0'; // Low - Teal
  if (normalized < 66) return '#36A2EB'; // Medium - Blue
  return '#FF6384'; // High - Red
};
