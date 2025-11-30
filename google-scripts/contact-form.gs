/**
 * Google Apps Script for Contact Form
 * 
 * This script handles contact form submissions from the website and stores them in Google Sheets.
 * 
 * Setup Instructions:
 * 1. Create a new Google Sheet (or use the same one as email collector)
 * 2. Name the first sheet "Contact Submissions" (or update the sheet name below)
 * 3. Add headers in Row 1: Name | Email | Phone | Message | Timestamp
 * 4. Open Script Editor: Extensions > Apps Script
 * 5. Replace the default code with this script
 * 6. Update the SHEET_NAME and SHEET_ID if needed
 * 7. Save the script
 * 8. Deploy as Web App:
 *    - Click "Deploy" > "New deployment"
 *    - Choose type: "Web app"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 *    - Click "Deploy"
 * 9. Copy the Web App URL and paste it in js/contact-form.js
 */

// Configuration
const SHEET_NAME = 'Contact Submissions'; // Name of the sheet tab
const SHEET_ID = 'YOUR_SHEET_ID_HERE'; // Optional: If not set, uses active spreadsheet

/**
 * Handle POST request from website
 */
function doPost(e) {
  try {
    // Get the active spreadsheet
    let sheet;
    if (SHEET_ID !== 'YOUR_SHEET_ID_HERE') {
      sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    } else {
      sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    }
    
    // Create sheet if it doesn't exist
    if (!sheet) {
      const spreadsheet = SHEET_ID !== 'YOUR_SHEET_ID_HERE' 
        ? SpreadsheetApp.openById(SHEET_ID) 
        : SpreadsheetApp.getActiveSpreadsheet();
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      sheet.appendRow(['Name', 'Email', 'Phone', 'Message', 'Timestamp']);
    }
    
    // Parse the form data
    const name = e.parameter.name || '';
    const email = e.parameter.email || '';
    const phone = e.parameter.phone || '';
    const message = e.parameter.message || '';
    const timestamp = e.parameter.timestamp || new Date().toISOString();
    
    // Validate required fields
    if (!name || !email || !message) {
      return ContentService
        .createTextOutput(JSON.stringify({
          success: false,
          message: 'Name, email, and message are required'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Validate email format
    if (!isValidEmail(email)) {
      return ContentService
        .createTextOutput(JSON.stringify({
          success: false,
          message: 'Invalid email address'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Add headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Name', 'Email', 'Phone', 'Message', 'Timestamp']);
    }
    
    // Append the new submission
    sheet.appendRow([name, email, phone, message, timestamp]);
    
    // Optional: Send email notification (uncomment and configure if needed)
    // sendEmailNotification(name, email, phone, message);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'Form submitted successfully'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: 'Error: ' + error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle GET request (for testing)
 */
function doGet(e) {
  return ContentService
    .createTextOutput('Contact Form API is running. Use POST method to submit contact forms.')
    .setMimeType(ContentService.MimeType.TEXT);
}

/**
 * Validate email format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Optional: Send email notification when form is submitted
 * Uncomment and configure this function if you want email notifications
 */
/*
function sendEmailNotification(name, email, phone, message) {
  const recipientEmail = 'your-email@example.com'; // Change to your email
  const subject = 'New Contact Form Submission from ' + name;
  const body = `
    New contact form submission received:
    
    Name: ${name}
    Email: ${email}
    Phone: ${phone}
    Message: ${message}
    
    Timestamp: ${new Date().toLocaleString()}
  `;
  
  MailApp.sendEmail({
    to: recipientEmail,
    subject: subject,
    body: body
  });
}
*/

/**
 * Test function (can be run from Script Editor)
 */
function testContactForm() {
  const mockEvent = {
    parameter: {
      name: 'Test User',
      email: 'test@example.com',
      phone: '+91 1234567890',
      message: 'This is a test message',
      timestamp: new Date().toISOString()
    }
  };
  
  const result = doPost(mockEvent);
  Logger.log(result.getContent());
}

