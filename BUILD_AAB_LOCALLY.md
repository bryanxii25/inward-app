# Build Inward AAB File Locally - Quick Guide

Due to authentication complexities in remote environments, it's often easier to build the AAB file directly on your computer. Follow this simple guide.

## Prerequisites

- Node.js 18+ installed on your computer
- npm or yarn package manager
- Your Expo account credentials
- The Inward app project files

## Step 1: Install EAS CLI

Open your terminal/command prompt and run:

```bash
npm install -g eas-cli
```

Verify installation:

```bash
eas --version
```

## Step 2: Navigate to Your Project

```bash
cd /path/to/inward-app
```

Replace `/path/to/inward-app` with the actual path to your Inward project directory.

## Step 3: Log In to Expo

```bash
eas login
```

This will open your browser and ask you to sign in with your Expo account. Complete the login process in your browser.

## Step 4: Build the AAB File

```bash
eas build --platform android --type app-bundle
```

This command will:
1. Validate your project
2. Upload your code to EAS Build servers
3. Build your app in the cloud
4. Sign it with a production key
5. Generate the AAB file

**Expected output:**
```
✓ Build started
✓ Build ID: abc123def456
✓ You can monitor the build at: https://expo.dev/accounts/[username]/builds/[id]
```

## Step 5: Wait for Build to Complete

The build typically takes 10-20 minutes. You can:

**Option A: Wait in terminal**
- The CLI will show progress and notify you when complete

**Option B: Check online**
- Visit the URL provided in the output
- Monitor build progress on expo.dev

## Step 6: Download the AAB File

Once the build completes, you'll see:

```
✓ Build finished
✓ Download URL: https://[download-link].aab
```

Click the download link or copy it to your browser to download the AAB file.

**Save the file with a clear name:**
```
inward-v1.0.0.aab
```

## Step 7: Verify the AAB File

Check that:
- File size is 50-100 MB
- File extension is `.aab`
- File is in a safe location

## Troubleshooting

### "Not logged in" error
```bash
eas logout
eas login
```

### "Build failed" error
- Check your internet connection
- Ensure `app.config.ts` is valid
- Verify all dependencies are installed: `npm install`

### "Version already exists" error
- Update the version in `app.config.ts`:
  ```typescript
  version: "1.0.1"  // Increment the version
  ```

## Next Steps

Once you have the AAB file:

1. Follow the detailed publication guide: `DETAILED_PUBLICATION_STEPS.md`
2. Upload to Google Play Store
3. Submit for review

## Need Help?

- Expo Docs: https://docs.expo.dev/build/introduction/
- EAS Build: https://docs.expo.dev/build/setup/
- Google Play Help: https://support.google.com/googleplay/android-developer

---

**That's it! You should now have your production-ready AAB file ready for Google Play Store submission.** 🚀
