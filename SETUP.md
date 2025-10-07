# UniStyleLiving - Quick Setup Guide

## 🚀 Quick Start (3 Steps)

### Step 1: Install Dependencies

Open PowerShell or Command Prompt in the project directory and run:

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- Tailwind CSS
- Framer Motion (for animations)
- React Icons

### Step 2: Start Development Server

```bash
npm run dev
```

### Step 3: Open in Browser

Navigate to: **http://localhost:3000**

That's it! Your luxury blog is now running! 🎉

---

## 📂 What's Included

### ✅ Complete Features

1. **Homepage** 
   - Stunning hero section
   - Category showcase (6 categories)
   - Featured articles
   - Newsletter signup

2. **Blog System**
   - 5 detailed articles (Jan-Aug 2025)
   - Real-time search
   - Category filtering
   - Pagination (6 posts per page)

3. **Article Pages**
   - Full content with images
   - Product recommendations with ratings
   - Related articles
   - Social sharing buttons

4. **Additional Pages**
   - About Us (team profiles, values)
   - Contact (form with validation)
   - Privacy Policy
   - Terms of Service

5. **Design Features**
   - Luxury gold & charcoal color scheme
   - Smooth animations
   - Mobile responsive
   - Social media integration

---

## 📝 Available Scripts

```bash
# Development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## 🎨 Customization Tips

### Change Colors
Edit `tailwind.config.js` - look for the `luxury` color definitions

### Add More Articles
Edit `data/blog-posts.ts` - follow the existing format

### Modify Categories
Edit `types/index.ts` - update the `CATEGORIES` array

### Change Images
Replace Unsplash URLs in blog posts with your own images

---

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js and deploy!

### Other Platforms

- **Netlify**: Supports Next.js
- **AWS Amplify**: Full Next.js support
- **Self-hosted**: Use `npm run build` then `npm start`

---

## 📱 Mobile Testing

The site is fully responsive. Test on:
- Desktop (1920x1080+)
- Tablet (768px-1024px)
- Mobile (375px-767px)

---

## 🎯 Key URLs

Once running on localhost:3000:

- **Homepage**: http://localhost:3000
- **Blog**: http://localhost:3000/blog
- **About**: http://localhost:3000/about
- **Contact**: http://localhost:3000/contact

### Sample Article URLs:
- http://localhost:3000/blog/luxury-timepieces-investment-2025
- http://localhost:3000/blog/premium-skincare-routine-2025
- http://localhost:3000/blog/luxury-home-automation-smart-sanctuary
- http://localhost:3000/blog/maldives-private-island-resorts-2025
- http://localhost:3000/blog/premium-credit-cards-maximizing-benefits

---

## ⚡ Performance

- **First Load**: ~2-3 seconds
- **Navigation**: Instant (client-side routing)
- **Images**: Optimized via Next.js Image component
- **SEO**: Excellent (server-side rendering)

---

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use a different port
npm run dev -- -p 3001
```

### Module Not Found Error
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Images Not Loading
- Check internet connection (images are from Unsplash)
- Images are loaded via CDN, ensure no firewall blocking

---

## 📧 Support

For questions or issues:
- **Email**: hello@unistyleliving.com
- **Check README.md** for detailed documentation

---

**Happy Blogging! 🎉**

