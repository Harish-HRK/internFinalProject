// Email Collector Form Handler
// This script handles email subscription form submissions to Google Sheets

document.addEventListener('DOMContentLoaded', function() {
    const emailForm = document.getElementById('emailForm');
    const emailInput = document.getElementById('subscriberEmail');
    const messageDiv = document.getElementById('emailFormMessage');

    if (!emailForm) return;

    // Replace this URL with your Google Apps Script Web App URL for email collection
    // Instructions: See docs/GOOGLE_SHEETS_SETUP.md
    const GOOGLE_SCRIPT_URL = 'YOUR_EMAIL_COLLECTOR_SCRIPT_URL_HERE';

    emailForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const email = emailInput.value.trim();

        // Client-side validation
        if (!email) {
            showMessage('Please enter your email address.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Disable form during submission
        const submitButton = emailForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Subscribing...';

        try {
            // Check if Google Script URL is configured
            if (GOOGLE_SCRIPT_URL === 'YOUR_EMAIL_COLLECTOR_SCRIPT_URL_HERE') {
                console.warn('Google Script URL not configured. Using mock submission.');
                // Simulate successful submission for demo purposes
                setTimeout(() => {
                    showMessage('Thank you for subscribing! (Demo mode - configure Google Script URL to enable real submissions)', 'success');
                    emailForm.reset();
                    submitButton.disabled = false;
                    submitButton.textContent = originalButtonText;
                }, 1000);
                return;
            }

            // Send data to Google Apps Script
            const formData = new FormData();
            formData.append('email', email);
            formData.append('timestamp', new Date().toISOString());

            const response = await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                const result = await response.text();
                showMessage('Thank you for subscribing! We\'ll keep you updated.', 'success');
                emailForm.reset();
            } else {
                throw new Error('Submission failed');
            }
        } catch (error) {
            console.error('Error submitting email:', error);
            showMessage('Sorry, something went wrong. Please try again later.', 'error');
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        }
    });

    function showMessage(message, type) {
        if (!messageDiv) return;

        messageDiv.textContent = message;
        messageDiv.className = `form-message ${type}`;
        messageDiv.style.display = 'block';

        // Hide message after 5 seconds for success messages
        if (type === 'success') {
            setTimeout(() => {
                messageDiv.style.display = 'none';
            }, 5000);
        }
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
});

