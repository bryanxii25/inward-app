# Inward - Personal Journaling App

A beautiful, privacy-first journaling application that helps you reflect on your daily experiences through text, voice, and video entries.

## Features

### Core Journaling

- **Text Journaling** - Write your thoughts with optional titles and word count tracking
- **Voice Journaling** - Record audio reflections with timer and playback preview
- **Video Journaling** - Capture video reflections with recording controls
- **Entry Management** - View, edit, and delete past entries with chronological ordering

### User Experience

- **Clean Interface** - Minimal, distraction-free design focused on reflection
- **Dark Mode** - Easy on the eyes with automatic theme switching
- **Responsive Design** - Works seamlessly on all Android devices
- **Haptic Feedback** - Tactile feedback for all interactions
- **Local Storage** - All entries stored securely on your device

### Privacy & Security

- **No Cloud Sync** - Your entries never leave your device
- **No Accounts** - Start journaling immediately without signup
- **No Tracking** - No analytics, no ads, no data collection
- **No Permissions** - Only requests permissions you explicitly grant

## Technology Stack

- **React Native** - Cross-platform mobile development
- **Expo SDK 54** - Simplified React Native development
- **TypeScript** - Type-safe JavaScript
- **NativeWind** - Tailwind CSS for React Native
- **Expo Router** - File-based routing
- **AsyncStorage** - Local data persistence
- **Expo Audio** - Audio recording and playback
- **Expo Video** - Video recording and playback

## Project Structure

```
inward-app/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Tab navigation
│   │   ├── index.tsx            # Home screen
│   │   ├── entries.tsx          # Entries list
│   │   ├── settings.tsx         # Settings screen
│   │   └── debug.tsx            # Debug/testing tools
│   ├── entry/
│   │   ├── new.tsx              # Entry type selection
│   │   ├── text.tsx             # Text entry creation
│   │   ├── voice.tsx            # Voice entry recording
│   │   ├── video.tsx            # Video entry recording
│   │   └── [id].tsx             # Entry detail view
│   └── _layout.tsx              # Root layout
├── components/
│   ├── screen-container.tsx     # SafeArea wrapper
│   ├── themed-view.tsx          # Themed container
│   └── ui/
│       └── icon-symbol.tsx      # Icon mapping
├── lib/
│   ├── entry-context.tsx        # Entry state management
│   ├── date-utils.ts            # Date formatting utilities
│   ├── dev-utils.tsx            # Development utilities
│   └── utils.ts                 # General utilities
├── hooks/
│   ├── use-colors.ts            # Theme colors hook
│   ├── use-color-scheme.ts      # Dark/light mode detection
│   └── use-auth.ts              # Authentication hook
├── assets/
│   └── images/
│       ├── icon.png             # App icon
│       ├── splash-icon.png      # Splash screen icon
│       └── favicon.png          # Web favicon
├── app.config.ts                # Expo configuration
├── theme.config.js              # Theme colors
├── tailwind.config.js           # Tailwind configuration
├── package.json                 # Dependencies
├── PRIVACY_POLICY.md            # Privacy policy
├── TERMS_OF_SERVICE.md          # Terms of service
└── GOOGLE_PLAY_STORE_GUIDE.md   # Publication guide
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm/pnpm
- Expo CLI: `npm install -g expo-cli`
- Android SDK (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/inward-app.git
cd inward-app

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Development

```bash
# Start Metro bundler
pnpm dev:metro

# In another terminal, start the API server
pnpm dev:server

# Or run both together
pnpm dev
```

### Testing

```bash
# Run unit tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Type checking
pnpm check
```

### Building

```bash
# Build for web
pnpm build

# Build for Android (requires EAS CLI)
eas build --platform android

# Build for iOS (requires EAS CLI and macOS)
eas build --platform ios
```

## Usage

### Creating Entries

1. **Home Screen** - Tap "Start New Entry" or use quick-start buttons
2. **Choose Type** - Select text, voice, or video
3. **Create** - Write, record, or capture your reflection
4. **Save** - Entries are saved locally on your device

### Viewing Entries

1. **Entries Tab** - Browse all past entries chronologically
2. **Entry Details** - Tap an entry to view full content
3. **Edit/Delete** - Modify or remove entries as needed

### Customization

1. **Settings Tab** - Adjust theme, notifications, and preferences
2. **Theme Selection** - Choose light, dark, or auto mode
3. **Notifications** - Enable/disable daily reminders

### Testing

1. **Debug Tab** - Access testing tools
2. **Load Sample Data** - Populate app with 7 realistic entries
3. **Clear All** - Reset app to empty state

## Data Management

### Local Storage

All journal entries are stored in AsyncStorage on your device:
- **Location:** Device's secure local storage
- **Encryption:** Protected by device security features
- **Backup:** Included in device backups (if enabled)

### Backup Recommendations

- Enable device backup (iCloud on iOS, Google Drive on Android)
- Regularly export important entries
- Keep device software updated

### Data Deletion

To permanently delete entries:
1. Open the app
2. Go to Entries tab
3. Tap an entry
4. Tap "Delete Entry"
5. Confirm deletion

## Privacy

Inward is designed with privacy as the foundation:

- **No Cloud Storage** - Entries never leave your device
- **No Tracking** - No analytics or user tracking
- **No Ads** - No advertising or sponsored content
- **No Permissions** - Only requests necessary permissions
- **No Accounts** - No signup or login required
- **No Data Sharing** - Your data is never shared with third parties

See [PRIVACY_POLICY.md](PRIVACY_POLICY.md) for complete details.

## Terms of Service

By using Inward, you agree to our [Terms of Service](TERMS_OF_SERVICE.md). Key points:

- You own all content you create
- We provide the app "as is"
- You're responsible for backing up your data
- We're not liable for data loss

## Publishing to Google Play Store

See [GOOGLE_PLAY_STORE_GUIDE.md](GOOGLE_PLAY_STORE_GUIDE.md) for complete step-by-step instructions including:

- Generating signing keys
- Building APK/AAB
- Creating app listing
- Preparing store assets
- Submitting for review

## Contributing

We welcome contributions! To contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write tests
5. Submit a pull request

## Known Limitations

- Voice playback not yet implemented (recording works)
- Video playback not yet implemented (recording works)
- No cloud sync (by design)
- No account system (by design)
- No sharing features (by design)

## Future Enhancements

Planned features for future releases:

- [ ] Audio playback with waveform visualization
- [ ] Video playback with controls
- [ ] Search and filter entries
- [ ] Export entries as PDF
- [ ] Mood tracking
- [ ] Tags and categories
- [ ] Reminders and notifications
- [ ] Statistics and insights
- [ ] iOS app
- [ ] Web version

## Troubleshooting

### App won't start

```bash
# Clear cache and reinstall
rm -rf node_modules
pnpm install
pnpm dev
```

### Entries not saving

- Check device storage space
- Ensure app has storage permissions
- Try clearing app cache

### Audio/video not recording

- Check microphone/camera permissions
- Ensure device has enough storage
- Try restarting the app

## Support

For issues, questions, or feedback:

- **GitHub Issues:** https://github.com/yourusername/inward-app/issues
- **Email:** support@inward.app
- **Privacy Concerns:** privacy@inward.app

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [Expo](https://expo.dev)
- Styled with [NativeWind](https://www.nativewind.dev)
- Icons from [Expo Vector Icons](https://icons.expo.fyi)
- Inspired by the power of self-reflection

## Author

Created with ❤️ for people who believe in the power of journaling.

---

**Inward** - Reflect daily, grow continuously.
