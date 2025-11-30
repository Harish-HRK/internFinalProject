# Deployment Guide

This guide provides step-by-step instructions for deploying the Editkaro.in website to various hosting platforms.

## Prerequisites

Before deploying:

1. ✅ Complete Google Sheets setup (see [GOOGLE_SHEETS_SETUP.md](GOOGLE_SHEETS_SETUP.md))
2. ✅ Update Google Script URLs in JavaScript files
3. ✅ Test the website locally
4. ✅ Replace placeholder content with actual content
5. ✅ Verify all links and forms work correctly

## Deployment Options

### Option 1: Netlify (Recommended)

Netlify offers free hosting with automatic deployments from Git.

#### Method A: Deploy via Netlify Dashboard

1. **Create Netlify Account**
   - Go to [netlify.com](https://www.netlify.com)
   - Sign up for a free account

2. **Prepare Your Files**
   - Ensure all files are in a folder
   - Make sure you have a `index.html` file at the root

3. **Deploy**
   - Log in to Netlify
   - Drag and drop your project folder onto the Netlify dashboard
   - Wait for deployment to complete
   - Your site will be live at a random URL like `random-name.netlify.app`

4. **Custom Domain (Optional)**
   - Go to Site settings → Domain management
   - Click "Add custom domain"
   - Follow the instructions to configure your domain

#### Method B: Deploy via Git

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Log in to Netlify
   - Click "New site from Git"
   - Choose your Git provider (GitHub, GitLab, Bitbucket)
   - Select your repository
   - Build settings:
     - **Build command**: Leave empty (static site)
     - **Publish directory**: `/` or leave as default
   - Click "Deploy site"

3. **Configure Environment (if needed)**
   - Go to Site settings → Environment variables
   - Add any necessary variables

#### Netlify Settings

- **Framework preset**: None (or Static HTML)
- **Build command**: (leave empty)
- **Publish directory**: `/`

### Option 2: Vercel

Vercel provides excellent performance and easy Git integration.

#### Deploy via Vercel Dashboard

1. **Create Vercel Account**
   - Go to [vercel.com](https://www.vercel.com)
   - Sign up for a free account

2. **Install Vercel CLI** (Optional)
   ```bash
   npm install -g vercel
   ```

3. **Deploy**
   - Log in to Vercel dashboard
   - Click "Add New Project"
   - Import your Git repository OR
   - Drag and drop your project folder

4. **Configure Project**
   - **Framework Preset**: Other
   - **Root Directory**: `./`
   - **Build Command**: (leave empty)
   - **Output Directory**: `./`
   - Click "Deploy"

5. **Custom Domain**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Configure DNS as instructed

#### Deploy via CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to project directory
cd editkaro-website

# Deploy
vercel

# Follow the prompts
# For production: vercel --prod
```

### Option 3: GitHub Pages

GitHub Pages offers free hosting for static websites directly from GitHub repositories.

#### Setup

1. **Create GitHub Repository**
   - Go to [github.com](https://www.github.com)
   - Create a new repository
   - Name it (e.g., `editkaro-website`)

2. **Push Your Code**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/editkaro-website.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click **Settings** tab
   - Scroll to **Pages** section
   - Under **Source**, select:
     - Branch: `main`
     - Folder: `/` (root)
   - Click **Save**

4. **Access Your Site**
   - Your site will be available at:
     `https://YOUR_USERNAME.github.io/editkaro-website/`
   - It may take a few minutes to go live

5. **Custom Domain (Optional)**
   - In the Pages settings, add your custom domain
   - Create a `CNAME` file in the root with your domain name
   - Configure DNS with your domain provider

### Option 4: Other Hosting Providers

The website can also be deployed to:

- **Firebase Hosting**
- **AWS S3 + CloudFront**
- **Surge.sh**
- **Cloudflare Pages**
- Any static hosting service

General steps:
1. Upload all files to the hosting provider
2. Ensure `index.html` is at the root
3. Configure the hosting to serve static files

## Post-Deployment Checklist

After deploying, verify:

- [ ] Website loads correctly
- [ ] All pages are accessible
- [ ] Navigation works on all pages
- [ ] Mobile menu functions properly
- [ ] Forms submit successfully
- [ ] Google Sheets integration works
- [ ] Portfolio filtering works
- [ ] All images load correctly
- [ ] Links are working
- [ ] Contact information is correct

## Environment-Specific Configuration

### Development vs Production

You may want different configurations for development and production:

1. **Google Script URLs**: Should be the same in both environments
2. **API Endpoints**: Already configured in JavaScript files
3. **Analytics**: Add Google Analytics or other tracking if needed

### Adding Analytics

To add Google Analytics:

1. Get your Google Analytics tracking ID
2. Add this code before `</head>` in all HTML files:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_TRACKING_ID');
</script>
```

## HTTPS and Security

All recommended hosting platforms provide HTTPS by default:

- **Netlify**: Automatic HTTPS
- **Vercel**: Automatic HTTPS
- **GitHub Pages**: Automatic HTTPS

Ensure:
- All forms submit over HTTPS
- No mixed content warnings
- Security headers are configured (usually automatic)

## Performance Optimization

Before deploying, consider:

1. **Image Optimization**
   - Compress images
   - Use appropriate formats (WebP when possible)
   - Use lazy loading for images

2. **Code Minification**
   - Minify CSS and JavaScript
   - Remove comments and whitespace

3. **Caching**
   - Configure cache headers
   - Most hosting platforms handle this automatically

## Troubleshooting

### Deployment Fails

- Check file structure
- Ensure `index.html` exists at root
- Check for syntax errors in HTML/CSS/JS
- Review deployment logs

### Forms Not Working After Deployment

- Verify Google Script URLs are correct
- Check CORS settings in Google Apps Script
- Ensure scripts are deployed with "Anyone" access
- Check browser console for errors

### Styles Not Loading

- Check file paths (case-sensitive on some servers)
- Ensure CSS files are in correct location
- Clear browser cache
- Check deployment logs for missing files

### 404 Errors

- Verify all file paths are correct
- Check that all files were uploaded
- Ensure case-sensitive paths match exactly

## Continuous Deployment

For automatic deployments:

1. **Netlify/Vercel**: Connect to Git repository
2. **GitHub Actions**: Set up workflow for GitHub Pages
3. Updates will deploy automatically when you push to repository

## Monitoring

After deployment, monitor:

- Website uptime
- Form submissions
- Error logs
- Performance metrics

Consider setting up:
- Uptime monitoring (UptimeRobot, Pingdom)
- Error tracking (Sentry)
- Analytics (Google Analytics)

## Rollback

If something goes wrong:

1. **Netlify**: Go to Deploys → Click previous deployment → Publish
2. **Vercel**: Go to Deployments → Click previous deployment → Promote
3. **GitHub Pages**: Revert to previous commit and push

## Support

For deployment issues:

- Check hosting platform documentation
- Review error logs
- Test locally first
- Verify file structure matches requirements

---

**Recommendation**: Start with Netlify or Vercel for the easiest deployment experience and best performance.

