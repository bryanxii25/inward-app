# Privacy Policy Deployment Guide

## Overview

The Inward app includes a comprehensive privacy policy that must be hosted at a publicly accessible URL for Google Play Store submission. This guide explains how to deploy and host the privacy policy.

## Privacy Policy File

The privacy policy is located at:
```
/public/privacy-policy.html
```

This is a standalone HTML file that can be hosted on any web server.

## Deployment Options

### Option 1: GitHub Pages (Recommended - Free)

GitHub Pages is a free, easy way to host static HTML files.

#### Steps:

1. **Create a GitHub repository** for your privacy policy (or use your existing project repo)
   ```bash
   git init
   git add public/privacy-policy.html
   git commit -m "Add privacy policy"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository settings
   - Scroll to "GitHub Pages" section
   - Select "main" branch as source
   - Select "/root" or `/public` folder
   - Click "Save"

3. **Access your privacy policy:**
   ```
   https://yourusername.github.io/inward/privacy-policy.html
   ```

### Option 2: Vercel (Recommended - Free)

Vercel is a modern hosting platform optimized for web applications.

#### Steps:

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel --prod
   ```

3. **Access your privacy policy:**
   ```
   https://your-project.vercel.app/privacy-policy.html
   ```

### Option 3: Netlify (Recommended - Free)

Netlify offers simple deployment for static sites.

#### Steps:

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy:**
   ```bash
   netlify deploy --prod --dir=public
   ```

3. **Access your privacy policy:**
   ```
   https://your-site.netlify.app/privacy-policy.html
   ```

### Option 4: AWS S3 + CloudFront

For a more robust solution, use AWS S3 with CloudFront CDN.

#### Steps:

1. **Create S3 bucket:**
   ```bash
   aws s3 mb s3://inward-privacy-policy
   ```

2. **Upload privacy policy:**
   ```bash
   aws s3 cp public/privacy-policy.html s3://inward-privacy-policy/
   ```

3. **Enable public access:**
   - In AWS S3 console, select the bucket
   - Go to "Permissions"
   - Add bucket policy to allow public read access

4. **Create CloudFront distribution:**
   - Use S3 bucket as origin
   - Set default root object to `privacy-policy.html`
   - Create distribution

5. **Access your privacy policy:**
   ```
   https://your-cloudfront-domain.cloudfront.net/privacy-policy.html
   ```

### Option 5: Your Own Domain

If you have your own domain, you can host the privacy policy there.

#### Steps:

1. **Upload to your web server:**
   ```bash
   scp public/privacy-policy.html user@yourdomain.com:/var/www/html/
   ```

2. **Access your privacy policy:**
   ```
   https://yourdomain.com/privacy-policy.html
   ```

## Recommended Setup

For most developers, we recommend:

1. **GitHub Pages** - If you already use GitHub
2. **Vercel** - For modern, fast hosting
3. **Netlify** - For simplicity and ease of use

All three options are free and require minimal setup.

## Privacy Policy URL for Google Play Store

Once deployed, use the full URL in your Google Play Store listing:

**Example URLs:**
- `https://yourusername.github.io/inward/privacy-policy.html`
- `https://your-project.vercel.app/privacy-policy.html`
- `https://your-site.netlify.app/privacy-policy.html`
- `https://yourdomain.com/privacy-policy.html`

## Testing Your Privacy Policy

1. **Visit the URL** in your browser to ensure it loads correctly
2. **Check mobile responsiveness** - The policy is mobile-friendly
3. **Verify all content** - Ensure all sections are readable
4. **Test links** - Ensure any links work properly

## Updating the Privacy Policy

If you need to update the privacy policy:

1. **Edit the HTML file** at `/public/privacy-policy.html`
2. **Update the "Last Updated" date** at the top and bottom
3. **Redeploy** to your hosting platform
4. **Update Google Play Store** if there are material changes

## Important Notes

- **Keep URL stable** - Once you submit to Google Play Store, keep the URL stable
- **HTTPS required** - Google Play Store requires HTTPS (all recommended options provide this)
- **Accessibility** - The privacy policy is designed to be accessible and mobile-friendly
- **Compliance** - The policy covers GDPR, CCPA, and other privacy regulations

## Customization

You may need to customize the privacy policy:

1. **Company information** - Update email and mailing address
2. **Contact details** - Add your support email
3. **Data retention** - Adjust based on your actual practices
4. **Third-party services** - Add any additional services you use

## Support

If you have questions about hosting or the privacy policy:

1. Check the deployment platform's documentation
2. Review Google Play Store's privacy policy requirements
3. Consult with a privacy attorney if needed

## Quick Start Command

For fastest deployment using Vercel:

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd /path/to/inward-app
vercel --prod

# Your privacy policy will be at:
# https://your-project.vercel.app/privacy-policy.html
```

---

**Next Steps:**
1. Choose a hosting platform
2. Deploy the privacy policy
3. Copy the URL
4. Add to Google Play Store listing
5. Submit app for review
