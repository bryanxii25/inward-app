/** @type {const} */
const themeColors = {
  primary: { light: '#4A90E2', dark: '#4A90E2' },
  background: { light: '#FFFFFF', dark: '#0F1419' },
  surface: { light: '#F5F7FA', dark: '#1A1F2E' },
  foreground: { light: '#1A1A1A', dark: '#FFFFFF' },
  muted: { light: '#666666', dark: '#B0B0B0' },
  border: { light: '#E0E0E0', dark: '#333333' },
  success: { light: '#27AE60', dark: '#4ADE80' },
  warning: { light: '#F39C12', dark: '#FBBF24' },
  error: { light: '#E74C3C', dark: '#F87171' },
};

/** Night mode theme - optimized for low-light environments */
const nightModeColors = {
  primary: { light: '#4A90E2', dark: '#5A9FFF' },
  background: { light: '#FFFFFF', dark: '#0A0E14' },
  surface: { light: '#F5F7FA', dark: '#141820' },
  foreground: { light: '#1A1A1A', dark: '#E8E8E8' },
  muted: { light: '#666666', dark: '#888888' },
  border: { light: '#E0E0E0', dark: '#2A2E38' },
  success: { light: '#27AE60', dark: '#3ABF5F' },
  warning: { light: '#F39C12', dark: '#F5A623' },
  error: { light: '#E74C3C', dark: '#E85D4E' },
};

module.exports = { themeColors, nightModeColors };
