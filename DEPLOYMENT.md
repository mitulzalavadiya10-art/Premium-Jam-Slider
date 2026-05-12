# 🚀 Deployment Guide

## GitHub Setup

### 1. Initialize Git Repository

```bash
cd premium-jam-slider
git init
git add .
git commit -m "Initial commit: Premium Jam Slider"
```

### 2. Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click "New Repository"
3. Name it: `premium-jam-slider`
4. Don't initialize with README (we already have one)
5. Click "Create repository"

### 3. Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/premium-jam-slider.git
git branch -M main
git push -u origin main
```

## 🌐 Deploy to Vercel (Recommended)

### Option 1: Via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Vite
5. Click "Deploy"

### Option 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

## 🔥 Deploy to Netlify

### Option 1: Via Netlify Dashboard

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy"

### Option 2: Via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

## 📦 Deploy to GitHub Pages

### 1. Update vite.config.js

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/premium-jam-slider/', // Your repo name
})
```

### 2. Install gh-pages

```bash
npm install --save-dev gh-pages
```

### 3. Update package.json

Add these scripts:

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### 4. Deploy

```bash
npm run deploy
```

Your site will be live at: `https://YOUR_USERNAME.github.io/premium-jam-slider/`

## 🐳 Docker Deployment

### Dockerfile

```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Build and Run

```bash
# Build image
docker build -t premium-jam-slider .

# Run container
docker run -p 8080:80 premium-jam-slider
```

## 🔧 Environment Variables

If you need environment variables, create `.env` file:

```env
VITE_API_URL=your_api_url
VITE_APP_NAME=Premium Jam Slider
```

Access in code:

```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## ✅ Pre-Deployment Checklist

- [ ] Test build locally: `npm run build && npm run preview`
- [ ] Check all images and videos load correctly
- [ ] Test on different browsers
- [ ] Test responsive design on mobile
- [ ] Update README with live demo link
- [ ] Add screenshots to README
- [ ] Test keyboard navigation
- [ ] Verify all animations work smoothly

## 📊 Performance Optimization

### Before Deployment

```bash
# Analyze bundle size
npm run build -- --mode production

# Check for unused dependencies
npx depcheck
```

### Optimize Assets

- Compress videos (use H.264 codec)
- Optimize images (use WebP format)
- Enable lazy loading for images
- Use CDN for assets

## 🔗 Custom Domain

### Vercel

1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Netlify

1. Go to Site Settings → Domain management
2. Add custom domain
3. Configure DNS

## 📈 Analytics (Optional)

### Google Analytics

Add to `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🆘 Troubleshooting

### Build Fails

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Videos Not Loading

- Check file paths are correct
- Ensure videos are in `public/assets/`
- Verify video format (MP4 recommended)

### Blank Page After Deploy

- Check browser console for errors
- Verify `base` path in vite.config.js
- Check if all assets are deployed

---

Need help? Open an issue on GitHub!
