// Contact Form Handler
// This script handles contact form submissions to Google Sheets

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const messageDiv = document.getElementById('contactFormMessage');

    if (!contactForm) return;

    // Replace this URL with your Google Apps Script Web App URL for contact form
    // Instructions: See docs/GOOGLE_SHEETS_SETUP.md
    const GOOGLE_SCRIPT_URL = 'YOUR_CONTACT_FORM_SCRIPT_URL_HERE';

    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const formData = {
            name: document.getElementById('contactName').value.trim(),
            email: document.getElementById('contactEmail').value.trim(),
            phone: document.getElementById('contactPhone').value.trim(),
            message: document.getElementById('contactMessage').value.trim()
        };

        // Client-side validation
        if (!validateForm(formData)) {
            return;
        }

        // Disable form during submission
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';

        try {
            // Check if Google Script URL is configured
            if (GOOGLE_SCRIPT_URL === 'YOUR_CONTACT_FORM_SCRIPT_URL_HERE') {
                console.warn('Google Script URL not configured. Using mock submission.');
                // Simulate successful submission for demo purposes
                setTimeout(() => {
                    showMessage('Thank you for your message! We\'ll get back to you soon. (Demo mode - configure Google Script URL to enable real submissions)', 'success');
                    contactForm.reset();
                    submitButton.disabled = false;
                    submitButton.textContent = originalButtonText;
                }, 1000);
                return;
            }

            // Send data to Google Apps Script
            const payload = new FormData();
            payload.append('name', formData.name);
            payload.append('email', formData.email);
            payload.append('phone', formData.phone);
            payload.append('message', formData.message);
            payload.append('timestamp', new Date().toISOString());

            const response = await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                body: payload
            });

            if (response.ok) {
                const result = await response.text();
                showMessage('Thank you for your message! We\'ll get back to you soon.', 'success');
                contactForm.reset();
            } else {
                throw new Error('Submission failed');
            }
        } catch (error) {
            console.error('Error submitting contact form:', error);
            showMessage('Sorry, something went wrong. Please try again later.', 'error');
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        }
    });

    function validateForm(data) {
        // Clear previous messages
        if (messageDiv) {
            messageDiv.style.display = 'none';
        }

        // Validate name
        if (!data.name || data.name.length < 2) {
            showMessage('Please enter your full name (at least 2 characters).', 'error');
            document.getElementById('contactName').focus();
            return false;
        }

        // Validate email
        if (!data.email) {
            showMessage('Please enter your email address.', 'error');
            document.getElementById('contactEmail').focus();
            return false;
        }

        if (!isValidEmail(data.email)) {
            showMessage('Please enter a valid email address.', 'error');
            document.getElementById('contactEmail').focus();
            return false;
        }

        // Validate phone
        if (!data.phone || data.phone.length < 10) {
            showMessage('Please enter a valid phone number (at least 10 digits).', 'error');
            document.getElementById('contactPhone').focus();
            return false;
        }

        // Validate message
        if (!data.message || data.message.length < 10) {
            showMessage('Please enter a message (at least 10 characters).', 'error');
            document.getElementById('contactMessage').focus();
            return false;
        }

        return true;
    }

    function showMessage(message, type) {
        if (!messageDiv) return;

        messageDiv.textContent = message;
        messageDiv.className = `form-message ${type}`;
        messageDiv.style.display = 'block';

        // Scroll to message
        messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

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

