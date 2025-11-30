/**
 * Google Apps Script for Email Collector
 * 
 * This script handles email subscriptions from the website and stores them in Google Sheets.
 * 
 * Setup Instructions:
 * 1. Create a new Google Sheet
 * 2. Name the first sheet "Email Subscriptions" (or update the sheet name below)
 * 3. Add headers in Row 1: Email | Timestamp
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
 * 9. Copy the Web App URL and paste it in js/email-collector.js
 */

// Configuration
const SHEET_NAME = 'Email Subscriptions'; // Name of the sheet tab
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
      sheet.appendRow(['Email', 'Timestamp']);
    }
    
    // Parse the form data
    const email = e.parameter.email || '';
    const timestamp = e.parameter.timestamp || new Date().toISOString();
    
    // Validate email
    if (!email || !isValidEmail(email)) {
      return ContentService
        .createTextOutput(JSON.stringify({
          success: false,
          message: 'Invalid email address'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Check if email already exists
    const existingEmails = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues().flat();
    if (existingEmails.includes(email)) {
      return ContentService
        .createTextOutput(JSON.stringify({
          success: false,
          message: 'Email already subscribed'
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Add headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Email', 'Timestamp']);
    }
    
    // Append the new email
    sheet.appendRow([email, timestamp]);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'Email subscribed successfully'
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
    .createTextOutput('Email Collector API is running. Use POST method to submit emails.')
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
 * Test function (can be run from Script Editor)
 */
function testEmailCollector() {
  const mockEvent = {
    parameter: {
      email: 'test@example.com',
      timestamp: new Date().toISOString()
    }
  };
  
  const result = doPost(mockEvent);
  Logger.log(result.getContent());
}

