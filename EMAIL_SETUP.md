# Email Setup Guide - Zoho Mail

## Overview
The contact form now includes a backend API that sends emails using Zoho Mail SMTP. This setup ensures your email address and credentials are kept secure and not exposed to users.

## Security Features
- ✅ Email address stored in environment variables (not exposed in code)
- ✅ Zoho App Password stored securely in environment variables
- ✅ Form validation on both client and server side
- ✅ Error handling and user feedback
- ✅ Professional HTML email templates

## Zoho Mail Setup Instructions

### 1. Zoho Mail Configuration

#### Step 1: Enable SMTP in Zoho Mail
1. Log in to your Zoho Mail account
2. Go to **Settings** → **Mail Accounts**
3. Select your email account
4. Go to **Security** tab
5. Enable **SMTP** access
6. Generate an **App Password** (don't use your regular password)

#### Step 2: Get SMTP Settings
- **SMTP Host:** `smtp.zoho.com`
- **SMTP Port:** `587` (TLS) or `465` (SSL)
- **Username:** Your full Zoho email address
- **Password:** The App Password you generated (not your regular password)

### 2. Environment Variables Setup

Create a `.env.local` file in your project root:

```env
# Your Zoho email address (the one you want to send emails from)
ZOHO_EMAIL=shubham@tracedrill.com

# Your Zoho App Password (not your regular password)
ZOHO_APP_PASSWORD=your_generated_app_password_here

# Your email address where you want to receive contact form submissions
ADMIN_EMAIL=shubham@tracedrill.com
```

### 3. Cloudflare Pages Environment Variables

For production deployment on Cloudflare Pages:

1. Go to your Cloudflare Pages dashboard
2. Navigate to your project settings
3. Go to "Environment variables"
4. Add the following variables:
   - `ZOHO_EMAIL`
   - `ZOHO_APP_PASSWORD`
   - `ADMIN_EMAIL`

### 4. Test the Setup

1. Start your development server: `npm run dev`
2. Fill out the contact form
3. Check your email for the submission
4. Check the console for any errors

## Email Template Features

The emails sent will include:
- Professional HTML formatting
- Contact information in a structured layout
- Timestamp and source information
- Branded styling with your company colors

## Troubleshooting

### Common Issues:

1. **Authentication Failed**
   - Make sure you're using the App Password, not your regular password
   - Verify your Zoho email address is correct
   - Check that SMTP is enabled in your Zoho account

2. **Connection Timeout**
   - Verify the SMTP host: `smtp.zoho.com`
   - Check the port: `587` for TLS or `465` for SSL
   - Ensure your firewall allows SMTP connections

3. **Email Not Received**
   - Check your spam folder
   - Verify the `ADMIN_EMAIL` environment variable is correct
   - Check the server logs for any errors

### Debug Steps:
1. Check the browser console for client-side errors
2. Check the server logs for API errors
3. Verify all environment variables are set correctly
4. Test with a simple email first

## Security Notes

- ✅ The `.env.local` file is automatically ignored by git
- ✅ Never commit App Passwords or email addresses to version control
- ✅ The API validates all input data
- ✅ Email addresses are sanitized before sending
- ✅ Using App Passwords instead of regular passwords for security

## Current Status

- ✅ Backend API created (`/api/contact`)
- ✅ Zoho Mail SMTP integration implemented
- ✅ Form validation implemented
- ✅ Error handling added
- ✅ Modal updated to use real API
- ✅ Professional HTML email templates
- ⏳ Environment variables setup (you need to configure)

## Support

If you encounter issues:
1. Check the Zoho Mail documentation
2. Verify your SMTP settings
3. Test with a simple email client first
4. Check the server logs for detailed error messages 