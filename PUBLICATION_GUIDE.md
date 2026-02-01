# Inward App - Google Play Store Publication Guide

## Complete Step-by-Step Instructions for Publishing to Google Play Store

### Prerequisites

Before you begin, ensure you have:
- A Google account
- $25 USD for Google Play Developer registration (one-time fee)
- The app's source code and assets (all included in this project)
- A computer with internet access

---

## Phase 1: Account Setup

### Step 1: Create Google Play Developer Account

1. Go to [Google Play Console](https://play.google.com/console)
2. Click "Create account"
3. Accept the terms and conditions
4. Pay the $25 registration fee
5. Complete your developer profile with:
   - Developer name
   - Email address
   - Phone number
   - Website (optional)
   - Address

**Estimated time:** 15-30 minutes

---

## Phase 2: Prepare Your App for Release

### Step 2: Generate Signed APK/AAB Bundle

The Inward app uses Expo, which makes building for Android straightforward.

#### Option A: Using EAS Build (Recommended)

1. **Install EAS CLI:**
   ```bash
   npm install -g eas-cli
   ```

2. **Log in to your Expo account:**
   ```bash
   eas login
   ```

3. **Configure your app for building:**
   ```bash
   eas build:configure
   ```

4. **Build for Android (AAB format for Play Store):**
   ```bash
   eas build --platform android --type app-bundle
   ```

5. **Wait for the build to complete** (typically 10-15 minutes)

6. **Download your AAB file** from the EAS dashboard

#### Option B: Local Build (Advanced)

If you prefer to build locally:

1. Generate a keystore file:
   ```bash
   keytool -genkey -v -keystore my-release-key.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias my-key-alias
   ```

2. Store the keystore file securely and note the passwords

3. Build using Expo:
   ```bash
   eas build --platform android --type app-bundle
   ```

**Important:** Keep your keystore file and passwords safe. You'll need them for future updates.

### Step 3: Prepare Store Assets

All store assets have been generated and are located in `/assets/store/`:

- **Feature Graphic:** `feature-graphic.png` (1024x500 PNG)
- **Screenshots:** `screenshot-1.png` through `screenshot-5.png` (1080x1920 each)
- **App Icon:** Already configured in `app.config.ts`

**Store Listing Content:**
- See `GOOGLE_PLAY_STORE_LISTING.md` for all copy and descriptions

---

## Phase 3: Create App Listing on Google Play Console

### Step 4: Create New App

1. Go to [Google Play Console](https://play.google.com/console)
2. Click "Create app"
3. Enter app name: **Inward**
4. Select category: **Lifestyle**
5. Select content rating: **Everyone**
6. Confirm you own the rights to the app
7. Click "Create app"

### Step 5: Fill in App Details

#### 1. App Access
- Select "This app is free"
- Click "Save"

#### 2. Ads
- Select "This app does not contain ads" (or select if you plan to add ads)
- Click "Save"

#### 3. Content Rating
- Complete the content rating questionnaire:
  - Violence: None
  - Sexual content: None
  - Profanity: None
  - Alcohol/tobacco/drugs: None
  - Gambling: None
  - All other categories: None
- Click "Save"

#### 4. Target Audience
- Select appropriate age groups
- Click "Save"

#### 5. Store Listing
- **App name:** Inward - Daily Journaling & Reflection
- **Short description:** Your personal space for daily reflection, mood tracking, and creative writing.
- **Full description:** (See `GOOGLE_PLAY_STORE_LISTING.md`)
- **Screenshots:** Upload all 5 screenshots
- **Feature graphic:** Upload feature graphic
- **App icon:** Should already be set
- **Category:** Lifestyle
- **Contact email:** Your support email
- **Privacy policy:** Add your privacy policy URL
- Click "Save"

#### 6. Pricing & Distribution
- **Countries:** Select all countries or your target markets
- **Device categories:** Phone and Tablet
- **Supported Android versions:** Minimum API 24 (Android 7.0)
- Click "Save"

---

## Phase 4: Upload Your App

### Step 6: Upload APK/AAB

1. Go to **Release** → **Production** in the left menu
2. Click "Create new release"
3. Upload your AAB file (downloaded from EAS Build)
4. Review the app details:
   - App name
   - Version code
   - Version name
   - Release notes

### Step 7: Add Release Notes

Enter release notes for version 1.0.0:

```
🎉 Inward v1.0.0 - Launch Release

Welcome to Inward, your personal journaling companion!

Features:
✍️ Text, voice, and video journaling
🤖 AI-powered daily prompts with morning/evening check-ins
📅 Monthly calendar view with entry tracking
🔥 Journaling streak tracker with motivational badges
🔍 Full-text search and filtering
😊 Mood tracking with 7 emotion indicators
🌙 Night mode for comfortable low-light journaling
📱 Beautiful, warm color palette
🔒 Complete privacy - all data stored locally

We're excited to launch Inward and help you build a meaningful journaling practice. Your feedback is invaluable!
```

### Step 8: Review & Submit

1. Review all app details one final time
2. Confirm:
   - App name is correct
   - All screenshots are uploaded
   - Feature graphic is correct
   - Description is compelling
   - Privacy policy URL is valid
   - Contact email is correct
3. Click "Review release"
4. Click "Start rollout to Production"
5. Confirm submission

---

## Phase 5: Post-Submission

### Step 9: Monitor Review Status

1. Go to **Release** → **Production**
2. Check the status of your app:
   - **In review:** Google is reviewing your app (typically 24-48 hours)
   - **Approved:** Your app is live!
   - **Rejected:** Review rejection reasons and resubmit

### Step 10: App Goes Live

Once approved, your app will be:
- Available on Google Play Store
- Searchable by app name and keywords
- Visible to users in your target countries
- Downloadable and installable

**Congratulations! Your app is now published! 🎉**

---

## Post-Launch Maintenance

### Monitoring Performance

1. **Track Downloads:**
   - Go to **Statistics** to see install trends
   - Monitor daily active users (DAU)
   - Track uninstall rates

2. **Monitor Crashes:**
   - Go to **Android Vitals** to check crash reports
   - Address any critical issues immediately
   - Push updates to fix bugs

3. **Read User Reviews:**
   - Go to **Reviews** to see user feedback
   - Respond to reviews (especially negative ones)
   - Use feedback to improve the app

### Pushing Updates

To release an update:

1. Update version code in `app.config.ts`
2. Build new AAB using EAS Build
3. Go to **Release** → **Production**
4. Click "Create new release"
5. Upload new AAB
6. Add release notes describing changes
7. Submit for review

---

## Troubleshooting

### Common Issues

**Issue: Build fails with EAS**
- Solution: Ensure you're logged into Expo and have a valid account
- Run `eas diagnostics` to check for issues

**Issue: App rejected for privacy policy**
- Solution: Ensure your privacy policy URL is valid and accessible
- Privacy policy must clearly explain data collection practices

**Issue: Screenshots not showing correctly**
- Solution: Ensure screenshots are exactly 1080x1920 pixels
- Use PNG format (not JPG)

**Issue: App crashes on Android**
- Solution: Check Android Vitals for crash reports
- Test on multiple Android devices before submitting updates

---

## Important Notes

### Privacy & Data

- **Inward stores all data locally** on the user's device
- No data is sent to servers or cloud storage
- Users have complete control over their personal reflections
- This is a major selling point—emphasize it in marketing

### Permissions

The app requests these permissions:
- **Microphone:** For voice recording
- **Camera:** For video recording
- **File storage:** For saving entries
- **Notifications:** For daily prompts

Always explain why each permission is needed.

### Future Enhancements

Consider these features for future updates:
- Cloud backup (optional premium feature)
- Export entries as PDF
- Sharing with trusted friends
- Mood statistics dashboard
- Integration with health apps

---

## Resources

- [Google Play Console Help](https://support.google.com/googleplay/android-developer)
- [Expo Build Documentation](https://docs.expo.dev/build/introduction/)
- [Android App Bundle Guide](https://developer.android.com/guide/app-bundle)
- [Privacy Policy Template](https://www.privacypolicygenerator.info/)

---

## Checklist Before Submission

- [ ] App builds successfully with EAS
- [ ] All screenshots are 1080x1920 PNG
- [ ] Feature graphic is 1024x500 PNG
- [ ] App icon is 512x512 PNG
- [ ] Privacy policy URL is valid
- [ ] Support email is correct
- [ ] Store listing copy is compelling
- [ ] Content rating is appropriate
- [ ] Release notes are clear
- [ ] Target countries are selected
- [ ] Minimum Android version is set (API 24+)
- [ ] All permissions are justified
- [ ] App has been tested on multiple devices

---

## Support

If you encounter issues during publication:

1. Check the [Google Play Console Help Center](https://support.google.com/googleplay/android-developer)
2. Review [Expo Build documentation](https://docs.expo.dev/build/introduction/)
3. Check the app's [GitHub issues](https://github.com) if applicable
4. Contact Google Play support through the console

---

**Good luck with your Inward app launch! 🚀**
