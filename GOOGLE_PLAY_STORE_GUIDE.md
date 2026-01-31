# Google Play Store Publication Guide for Inward

This guide walks you through the complete process of preparing and publishing the Inward app to the Google Play Store.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Generate Signing Key](#generate-signing-key)
3. [Build the APK/AAB](#build-the-apkaab)
4. [Create Google Play Console Account](#create-google-play-console-account)
5. [Create App Listing](#create-app-listing)
6. [Prepare Store Assets](#prepare-store-assets)
7. [Submit for Review](#submit-for-review)
8. [Post-Launch](#post-launch)

---

## Prerequisites

Before you begin, ensure you have:

- A Google account
- A Google Play Developer account ($25 one-time registration fee)
- Java Development Kit (JDK) installed
- Android SDK installed
- Expo CLI installed
- The Inward app project ready

### Install Required Tools

```bash
# Install EAS CLI (Expo Application Services)
npm install -g eas-cli

# Or with pnpm
pnpm add -g eas-cli
```

---

## Generate Signing Key

Android requires all apps to be digitally signed. You need to generate a signing key.

### Option 1: Using EAS Build (Recommended)

```bash
# Navigate to your project
cd /home/ubuntu/inward-app

# Initialize EAS
eas build:configure

# Follow the prompts to set up Android signing
# EAS will manage your signing key securely
```

### Option 2: Manual Signing Key Generation

```bash
# Generate a keystore file
keytool -genkey -v -keystore inward-release-key.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias inward-key

# You'll be prompted for:
# - Keystore password (remember this!)
# - Key password (remember this!)
# - Name, organization, city, state, country
```

**Important:** Keep your keystore file and passwords safe. You'll need them for future updates.

---

## Build the APK/AAB

### Using EAS Build (Recommended)

```bash
# Build for Android
eas build --platform android --release

# This will:
# 1. Build the app
# 2. Sign it with your key
# 3. Generate an AAB (Android App Bundle)
# 4. Upload to EAS servers
```

### Manual Build with Expo

```bash
# Generate the APK
eas build --platform android --type apk

# Or generate AAB (preferred for Play Store)
eas build --platform android --type app-bundle
```

### Build Output

The build process will generate:
- **AAB file** (`*.aab`) - Recommended for Google Play Store
- **APK file** (`*.apk`) - For direct installation testing

---

## Create Google Play Console Account

1. Go to [Google Play Console](https://play.google.com/console)
2. Sign in with your Google account
3. Accept the Developer Agreement
4. Pay the $25 registration fee
5. Complete your developer profile

### Developer Profile Setup

- Developer name: "Inward"
- Contact email: your-email@example.com
- Website: (optional)
- Phone number: (required)

---

## Create App Listing

### 1. Create New App

1. In Google Play Console, click "Create app"
2. Enter app name: "Inward"
3. Select language: English
4. Select category: "Lifestyle"
5. Select content rating: "Not an app for children"
6. Click "Create app"

### 2. App Details

**Store Listing > App Details**

- **App name:** Inward
- **Short description (80 characters):** Personal self-reflective daily journaling app
- **Full description (4000 characters):**

```
Inward is a personal journaling app designed to help you reflect on your daily experiences and thoughts. 

Features:
• Text journaling - Write your thoughts with optional titles
• Voice journaling - Record audio reflections
• Video journaling - Capture video reflections
• Local storage - All entries stay on your device
• Dark mode - Easy on the eyes
• Simple interface - Focus on reflection, not complexity

Why Inward?
- Privacy first: All your entries are stored locally on your device
- No accounts needed: Start journaling immediately
- No ads: Pure, distraction-free journaling
- Lightweight: Small app size, fast performance
- Beautiful design: Thoughtfully crafted interface

Inward encourages daily reflection and self-awareness. Whether you're tracking personal growth, processing emotions, or simply documenting your life, Inward provides a safe space for your thoughts.

Start your reflection journey today.
```

- **Promotional text (80 characters):** Reflect daily with local privacy

### 3. Graphics and Images

**Store Listing > Graphics**

You need to provide:

1. **App Icon (512x512 px)**
   - Use the generated icon from `assets/images/icon.png`
   - Must be PNG format
   - No rounded corners (Play Store will add them)

2. **Feature Graphic (1024x500 px)**
   - Create a promotional banner
   - Include app name and key features
   - Recommended: Use design tool or hire designer

3. **Screenshots (minimum 2, maximum 8)**
   - Size: 1080x1920 px (9:16 aspect ratio)
   - Show key features:
     - Home screen
     - Creating a text entry
     - Entries list
     - Settings screen
   - Add captions explaining features

4. **Video Preview (optional)**
   - 15-30 second video
   - Shows app in action
   - Recommended for better conversion

### 4. Content Rating

**Content Rating > Questionnaire**

1. Click "Start questionnaire"
2. Answer questions about app content
3. For Inward:
   - Violence: None
   - Sexual content: None
   - Profanity: None
   - Alcohol/tobacco: None
   - Gambling: No
   - Ads: No
4. Submit questionnaire
5. Get content rating (usually Everyone)

### 5. Pricing and Distribution

**Pricing > Pricing and distribution**

- **Pricing:** Free
- **Countries:** Select all (or your preferred countries)
- **Devices:** Phone and Tablet
- **Minimum API level:** 24 (Android 7.0)

---

## Prepare Store Assets

### Create Screenshots

You'll need 2-8 screenshots showing:

1. **Home Screen**
   - Title: "Daily Reflection"
   - Show entry status and quick actions

2. **Create Entry**
   - Title: "Three Ways to Journal"
   - Show text, voice, video options

3. **Text Entry**
   - Title: "Write Your Thoughts"
   - Show text editor

4. **Entries List**
   - Title: "Browse Your Reflections"
   - Show list of past entries

5. **Settings**
   - Title: "Customize Your Experience"
   - Show theme options

### Design Recommendations

- Use consistent branding (blue color scheme)
- Add text overlays explaining features
- Use high-quality screenshots
- Test on actual device or emulator
- Include captions in English

---

## Upload Build and Submit

### 1. Upload AAB

**Release > Production**

1. Click "Create new release"
2. Click "Browse files" under "Android App Bundle"
3. Select your `.aab` file
4. Click "Upload"
5. Wait for processing (usually 5-10 minutes)

### 2. Review Release Details

- **Version name:** 1.0.0
- **Version code:** 1
- **Release notes:** "Initial release of Inward journaling app"

### 3. Add Privacy Policy and Terms

**App content > App content**

- **Privacy policy:** Link to your privacy policy
  - Host on GitHub: https://github.com/yourusername/inward-app/blob/main/PRIVACY_POLICY.md
  - Or use a service like GitHub Pages
- **Terms of service:** Link to terms
  - Host on GitHub: https://github.com/yourusername/inward-app/blob/main/TERMS_OF_SERVICE.md

### 4. Complete Compliance

**App content > Compliance**

- **Target audience:** Adults
- **Content guidelines:** Confirm compliance
- **Ads:** No ads in app
- **Permissions:** Review requested permissions

### 5. Submit for Review

1. Review all information
2. Click "Review release"
3. Fix any errors
4. Click "Submit release"
5. Wait for review (typically 24-48 hours)

---

## Post-Launch

### Monitor Performance

1. **Google Play Console Dashboard**
   - Track installs
   - Monitor ratings and reviews
   - Check crash reports
   - Review user feedback

2. **Respond to Reviews**
   - Reply to user reviews
   - Address issues and feedback
   - Thank users for positive reviews

### Updates and Maintenance

1. **Bug Fixes**
   - Fix reported crashes
   - Address user-reported issues
   - Test thoroughly before release

2. **New Features**
   - Plan future enhancements
   - Gather user feedback
   - Implement improvements

3. **Release Updates**
   - Increment version number
   - Write release notes
   - Follow same submission process

---

## Troubleshooting

### Common Issues

**"App not optimized for this device"**
- Ensure minimum API level is set correctly in app.config.ts
- Test on multiple Android versions

**"Crashes on launch"**
- Check logcat for errors
- Test on emulator and real device
- Review crash reports in Play Console

**"Permissions not working"**
- Verify permissions in app.config.ts
- Test on Android 6.0+ (runtime permissions)
- Check AndroidManifest.xml

**"Build fails"**
- Clear cache: `eas build:configure --reset`
- Update EAS CLI: `npm install -g eas-cli@latest`
- Check Android SDK version

---

## Checklist

Before submitting to Google Play Store:

- [ ] App builds successfully
- [ ] All features tested on Android device
- [ ] Privacy Policy written and hosted
- [ ] Terms of Service written and hosted
- [ ] App icon created (512x512 PNG)
- [ ] Screenshots created (1080x1920 PNG)
- [ ] Feature graphic created (1024x500 PNG)
- [ ] App description written
- [ ] Content rating questionnaire completed
- [ ] Signing key generated and backed up
- [ ] AAB file built and ready
- [ ] Google Play Developer account created
- [ ] App listing created
- [ ] All store assets uploaded
- [ ] Privacy policy and terms linked
- [ ] Release submitted for review

---

## Next Steps

After your app is published:

1. **Monitor reviews and ratings**
2. **Respond to user feedback**
3. **Plan updates and improvements**
4. **Consider iOS publication** (similar process with App Store)
5. **Market your app** (social media, app review sites, etc.)

---

## Additional Resources

- [Google Play Console Help](https://support.google.com/googleplay/android-developer)
- [Expo Build Documentation](https://docs.expo.dev/build/introduction/)
- [Android App Bundle Guide](https://developer.android.com/guide/app-bundle)
- [Google Play Policies](https://play.google.com/about/developer-content-policy/)

---

## Support

For questions or issues during publication:

- **Expo Support:** https://expo.dev/help
- **Google Play Support:** https://support.google.com/googleplay
- **Inward Support:** privacy@inward.app

Good luck publishing Inward! We're excited to see your app help people on their journaling journey.
