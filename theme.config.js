/** @type {const} */
const themeColors = {
  // Warm terracotta/amber primary - inviting and creative
  primary: { light: '#C97A5C', dark: '#E8A878' },
  // Warm cream/beige backgrounds - soft and welcoming
  background: { light: '#FBF8F3', dark: '#1A1410' },
  // Warm sand/taupe surfaces - gentle and inspiring
  surface: { light: '#F5EFE7', dark: '#2A2420' },
  // Warm charcoal/cream text - excellent contrast
  foreground: { light: '#2B2520', dark: '#F5EFE7' },
  // Warm gray/taupe muted text
  muted: { light: '#8B7D6F', dark: '#A89888' },
  // Warm beige/tan borders
  border: { light: '#E8DFD3', dark: '#3D3530' },
  // Warm sage green for success
  success: { light: '#9B9A7A', dark: '#B8B698' },
  // Warm golden amber for warning
  warning: { light: '#D4A574', dark: '#E8B88A' },
  // Warm rust/coral for error
  error: { light: '#C85A54', dark: '#E07A6F' },
};

/** Night mode theme - warm tones optimized for low-light environments */
const nightModeColors = {
  // Warm amber for night mode - easier on eyes
  primary: { light: '#C97A5C', dark: '#F0B896' },
  // Very dark warm brown for night mode background
  background: { light: '#FBF8F3', dark: '#0F0D0A' },
  // Dark warm surface for night mode
  surface: { light: '#F5EFE7', dark: '#1F1A16' },
  // Warm cream for night mode text
  foreground: { light: '#2B2520', dark: '#F0E8E0' },
  // Warm gray for night mode muted
  muted: { light: '#8B7D6F', dark: '#9A8B7F' },
  // Warm border for night mode
  border: { light: '#E8DFD3', dark: '#3A3228' },
  // Warm sage for night mode success
  success: { light: '#9B9A7A', dark: '#A89A7A' },
  // Warm gold for night mode warning
  warning: { light: '#D4A574', dark: '#E0B88A' },
  // Warm rust for night mode error
  error: { light: '#C85A54', dark: '#D87060' },
};

module.exports = { themeColors, nightModeColors };
