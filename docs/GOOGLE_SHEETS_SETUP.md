# Google Sheets Integration Setup Guide

This guide will walk you through setting up Google Sheets integration for the email collector and contact form on the Editkaro.in website.

## Prerequisites

- A Google account
- Access to Google Sheets
- Access to Google Apps Script

## Setup Instructions

### Step 1: Create Google Sheets

You'll need to create two Google Sheets (or use one sheet with multiple tabs):

#### Option A: Separate Sheets

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet for **Email Subscriptions**
3. Create another new spreadsheet for **Contact Submissions**

#### Option B: Single Sheet with Multiple Tabs (Recommended)

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet named "Editkaro Website Data"
3. Rename the first sheet tab to "Email Subscriptions"
4. Create a new sheet tab named "Contact Submissions"

### Step 2: Set Up Email Subscriptions Sheet

1. Open the "Email Subscriptions" sheet (or tab)
2. In Row 1, add headers:
   - Column A: `Email`
   - Column B: `Timestamp`
3. Format Row 1 as header (bold, different background color)

### Step 3: Set Up Contact Submissions Sheet

1. Open the "Contact Submissions" sheet (or tab)
2. In Row 1, add headers:
   - Column A: `Name`
   - Column B: `Email`
   - Column C: `Phone`
   - Column D: `Message`
   - Column E: `Timestamp`
3. Format Row 1 as header (bold, different background color)

### Step 4: Create Google Apps Script for Email Collector

1. Open the Google Sheet where you want to store email subscriptions
2. Go to **Extensions** → **Apps Script**
3. Delete any default code
4. Copy the entire contents of `google-scripts/email-collector.gs` from this project
5. Paste it into the Apps Script editor
6. Update the configuration if needed:
   ```javascript
   const SHEET_NAME = 'Email Subscriptions'; // Make sure this matches your sheet name
   ```
7. Click **Save** (or press Ctrl+S / Cmd+S)
8. Name your project (e.g., "Editkaro Email Collector")

### Step 5: Deploy Email Collector Script

1. In the Apps Script editor, click **Deploy** → **New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Choose **Web app**
4. Fill in the deployment settings:
   - **Description**: "Email Collector Web App"
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
5. Click **Deploy**
6. **IMPORTANT**: Click **Authorize access** and grant permissions
7. Copy the **Web app URL** (it will look like: `https://script.google.com/macros/s/...`)
8. Click **Done**

### Step 6: Create Google Apps Script for Contact Form

1. Open the Google Sheet where you want to store contact submissions
2. Go to **Extensions** → **Apps Script**
3. Delete any default code
4. Copy the entire contents of `google-scripts/contact-form.gs` from this project
5. Paste it into the Apps Script editor
6. Update the configuration if needed:
   ```javascript
   const SHEET_NAME = 'Contact Submissions'; // Make sure this matches your sheet name
   ```
7. Click **Save**
8. Name your project (e.g., "Editkaro Contact Form")

### Step 7: Deploy Contact Form Script

1. In the Apps Script editor, click **Deploy** → **New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Choose **Web app**
4. Fill in the deployment settings:
   - **Description**: "Contact Form Web App"
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
5. Click **Deploy**
6. **IMPORTANT**: Click **Authorize access** and grant permissions
7. Copy the **Web app URL**
8. Click **Done**

### Step 8: Configure Website Scripts

1. Open `js/email-collector.js` in a text editor
2. Find line 11:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_EMAIL_COLLECTOR_SCRIPT_URL_HERE';
   ```
3. Replace `YOUR_EMAIL_COLLECTOR_SCRIPT_URL_HERE` with the Web app URL from Step 5
4. Save the file

5. Open `js/contact-form.js` in a text editor
6. Find line 8:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_CONTACT_FORM_SCRIPT_URL_HERE';
   ```
7. Replace `YOUR_CONTACT_FORM_SCRIPT_URL_HERE` with the Web app URL from Step 7
8. Save the file

### Step 9: Test the Integration

1. Open your website (locally or deployed)
2. Test the email collector:
   - Enter an email address
   - Click "Subscribe"
   - Check your Google Sheet - a new row should appear
3. Test the contact form:
   - Fill out the contact form
   - Submit it
   - Check your Google Sheet - a new row should appear

## Troubleshooting

### Forms Not Working

- **Check JavaScript Console**: Open browser DevTools (F12) and check for errors
- **Verify URLs**: Make sure the Google Script URLs are correctly pasted (no extra spaces)
- **Check Permissions**: Ensure the scripts are deployed with "Anyone" access
- **Test Scripts Directly**: Try accessing the Web App URLs in a browser to see if they respond

### Data Not Appearing in Sheets

- **Check Sheet Names**: Ensure the sheet tab names match exactly (case-sensitive)
- **Check Permissions**: The script needs permission to edit the sheet
- **Review Script Logs**: In Apps Script editor, go to Executions to see error logs

### CORS Errors

- **Deploy as Web App**: Make sure you deployed as "Web app", not "API Executable"
- **Access Level**: Must be set to "Anyone" (or "Anyone with Google account")

### Authorization Issues

- **Re-authorize**: Delete the deployment and create a new one
- **Check Permissions**: In Apps Script, go to View → Show → Execution transcript

## Security Notes

- The Web App URLs are public, but they only accept POST requests with valid data
- You can restrict access by changing "Who has access" to "Anyone with Google account"
- For production, consider adding additional validation or authentication

## Advanced Configuration

### Using Same Sheet for Both Forms

If you want both forms to use the same Google Sheet:

1. Create one spreadsheet with two tabs: "Email Subscriptions" and "Contact Submissions"
2. When creating scripts, use the same spreadsheet
3. Update the `SHEET_ID` in each script to point to the same spreadsheet ID
4. The scripts will automatically use the correct sheet tab based on `SHEET_NAME`

### Email Notifications

To receive email notifications when forms are submitted:

1. Open `google-scripts/contact-form.gs`
2. Find the `sendEmailNotification` function (commented out)
3. Uncomment it
4. Update `recipientEmail` with your email address
5. Uncomment the function call in `doPost`
6. Redeploy the script

### Using Spreadsheet ID

If you want to specify a particular spreadsheet:

1. Get the spreadsheet ID from the URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_HERE/edit`
2. Update `SHEET_ID` in the script:
   ```javascript
   const SHEET_ID = 'your-spreadsheet-id-here';
   ```

## Support

If you encounter issues:

1. Check the browser console for JavaScript errors
2. Check Apps Script execution logs
3. Verify all URLs are correctly configured
4. Test the Web App URLs directly in a browser

---

**Note**: Keep your Google Sheet and Apps Script URLs secure. Don't commit them to public repositories without proper configuration.

