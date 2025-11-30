# Editkaro.in Website

A complete, responsive website for Editkaro.in - a professional social media marketing and video editing agency.

## Project Overview

This website provides a comprehensive online presence for Editkaro.in, featuring:

- **Home Page**: Engaging hero section, services overview, and email subscription form
- **Portfolio Page**: Categorized video showcase with filtering capabilities
- **About Us Page**: Mission, vision, and company information
- **Contact Us Page**: Contact form integrated with Google Sheets
- **Team Page**: Team member showcase with placeholder content

## Features

- ✅ Fully responsive design (Mobile, Tablet, Desktop)
- ✅ Modern, professional UI/UX
- ✅ Google Sheets integration for form submissions
- ✅ Email collector for newsletter subscriptions
- ✅ Portfolio filtering by categories
- ✅ Mobile-friendly navigation menu
- ✅ SEO optimized
- ✅ Fast loading times
- ✅ Accessible design

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend Integration**: Google Apps Script
- **Hosting**: Netlify / Vercel / GitHub Pages compatible

## Project Structure

```
editkaro-website/
├── index.html              # Home page
├── portfolio.html          # Portfolio page
├── about.html              # About Us page
├── contact.html            # Contact Us page
├── team.html               # Team page
├── styles/
│   ├── main.css           # Main stylesheet
│   └── responsive.css     # Responsive breakpoints
├── js/
│   ├── navigation.js      # Navigation and menu functionality
│   ├── email-collector.js # Email subscription handler
│   ├── contact-form.js    # Contact form handler
│   └── portfolio.js       # Portfolio filtering
├── google-scripts/
│   ├── email-collector.gs # Google Apps Script for emails
│   └── contact-form.gs    # Google Apps Script for contacts
└── docs/
    ├── GOOGLE_SHEETS_SETUP.md  # Google Sheets setup guide
    └── DEPLOYMENT.md           # Deployment instructions
```

## Getting Started

### Prerequisites

- A modern web browser
- A Google account (for Google Sheets integration)
- A code editor (optional, for customization)

### Installation

1. Clone or download this repository
2. Open `index.html` in a web browser to view the website locally

### Google Sheets Integration Setup

Before the forms will work, you need to set up Google Sheets integration:

1. Follow the detailed instructions in [docs/GOOGLE_SHEETS_SETUP.md](docs/GOOGLE_SHEETS_SETUP.md)
2. Update the Google Script URLs in:
   - `js/email-collector.js` (line 11)
   - `js/contact-form.js` (line 8)

## Customization

### Colors

Edit CSS variables in `styles/main.css` (lines 6-18) to change the color scheme:

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #ec4899;
    /* ... more variables ... */
}
```

### Content

- Edit HTML files to update text content
- Replace placeholder team images in `team.html`
- Update portfolio video embeds in `portfolio.html`
- Modify contact information in `contact.html` and footer sections

### Portfolio Videos

To add your own videos to the portfolio:

1. Upload videos to YouTube or Vimeo
2. Get the embed URL for each video
3. Replace the iframe `src` attributes in `portfolio.html`

## Deployment

The website can be deployed to various hosting platforms. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed deployment instructions for:

- Netlify
- Vercel
- GitHub Pages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Portfolio Categories

The portfolio includes the following video categories:

- Short Form
- Long Form
- Gaming Videos
- Football Edits
- eCommerce Ads
- Documentary Style
- Color Grading
- Anime Videos
- Ads

## Form Integration

### Email Collector

- Collects email addresses for newsletter subscriptions
- Stores data in Google Sheets
- Validates email format before submission

### Contact Form

- Collects: Name, Email, Phone Number, Message
- Stores data in Google Sheets
- Includes client-side validation
- Shows success/error messages

## Performance

- Optimized images (using placeholder services)
- Minification-ready code structure
- Fast loading times
- SEO-friendly markup

## License

This project is created for Editkaro.in. All rights reserved.

## Support

For issues or questions:

1. Check the documentation in the `docs/` folder
2. Review the Google Sheets setup guide
3. Ensure all JavaScript files are properly configured

## Acknowledgments

- Built with modern web standards
- Designed for accessibility and performance
- Integrated with Google Apps Script for backend functionality

---

**Note**: Remember to configure the Google Apps Script URLs in the JavaScript files before deploying to production.

