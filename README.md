# UniStyleLiving - Luxury Lifestyle Blog

A premium, sophisticated blog website featuring luxury lifestyle content across six curated categories: Fashion & Accessories, Health & Beauty, Home & Garden, Travel & Accommodation, Finance & Insurance, and Food & Beverage.

## ✨ Features

- **🎨 Luxury Design**: High-end, elegant UI with gold accents and sophisticated animations
- **📱 Fully Responsive**: Optimized for all devices (desktop, tablet, mobile)
- **🔍 Advanced Search**: Real-time search functionality across all articles
- **🏷️ Category Filtering**: Filter articles by 6 distinct luxury lifestyle categories
- **📄 Pagination**: Smooth pagination for better content navigation
- **📝 5 Detailed Articles**: Medium-length articles with relevant, realistic images
- **🛍️ Product Recommendations**: Each article features curated product suggestions with ratings
- **💫 Smooth Animations**: Framer Motion powered transitions and effects
- **🎯 SEO Optimized**: Built with Next.js for excellent search engine visibility
- **🌐 Social Media Integration**: Connected social media icons and sharing functionality

## 📁 Project Structure

```
UniStyleLiving/
├── 📱 app/                      # Next.js app directory
│   ├── about/
│   │   └── page.tsx             # About page
│   ├── blog/
│   │   ├── [slug]/
│   │   │   └── page.tsx         # Individual blog post pages
│   │   └── page.tsx             # Blog listing page with filters
│   ├── contact/
│   │   └── page.tsx             # Contact page with form
│   ├── privacy/
│   │   └── page.tsx             # Privacy policy
│   ├── terms/
│   │   └── page.tsx             # Terms of service
│   ├── layout.tsx               # Root layout with header/footer
│   ├── page.tsx                 # Homepage
│   └── globals.css              # Global styles
├── 🔧 components/               # React components
│   ├── Header.tsx               # Navigation header
│   └── Footer.tsx               # Footer with links and social media
├── 📊 data/                     # Data files
│   └── blog-posts.ts            # All blog content and metadata
├── 📚 docs/                     # 📖 Documentation System (NEW!)
│   ├── 🔧 image-fixes/          # Image repair reports
│   ├── ⚙️ feature-fixes/        # Feature enhancement reports
│   ├── 📊 reports/              # Project status reports
│   ├── 📚 guides/               # User guides and documentation
│   ├── 📦 archive/              # Archived temporary files
│   └── 📝 README.md             # Documentation guide
├── 🌐 html-version/             # Static HTML implementation
│   ├── *.html                   # HTML pages
│   ├── *-fallback.svg           # Fallback images
│   ├── styles.css               # CSS styles
│   └── script.js                # JavaScript functionality
├── 🎯 types/                    # TypeScript definitions
│   └── index.ts                 # TypeScript type definitions
├── 📦 public/                   # Static assets
├── ⚙️ package.json              # Dependencies and scripts
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 📚 Documentation

### 📖 Find What You Need

- **🔧 Image Fixes** - [`docs/image-fixes/`](docs/image-fixes/) - All image repair and optimization reports
- **⚙️ Feature Fixes** - [`docs/feature-fixes/`](docs/feature-fixes/) - Feature enhancements and improvements  
- **📊 Status Reports** - [`docs/reports/`](docs/reports/) - Project progress and testing reports
- **📚 Guides** - [`docs/guides/`](docs/guides/) - User guides and development documentation
- **📦 Archive** - [`docs/archive/`](docs/archive/) - Historical files and temporary documents

### 🎯 Quick Access

- **Project Structure Guide** - [`docs/guides/project-structure.md`](docs/guides/project-structure.md)
- **Documentation Index** - [`docs/README.md`](docs/README.md)

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd UniStyleLiving
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📝 Blog Categories

The website features articles across six luxury lifestyle categories:

1. **Fashion & Accessories** - Luxury timepieces, designer clothing, premium accessories
2. **Health & Beauty** - Clinical-grade skincare, wellness products, beauty innovations
3. **Home & Garden** - Smart home automation, interior design, luxury furnishings
4. **Travel & Accommodation** - Private island resorts, luxury hotels, exclusive destinations
5. **Finance & Insurance** - Premium credit cards, investment strategies, wealth management
6. **Food & Beverage** - Fine dining, gourmet products, culinary experiences

## 📄 Current Articles (2025)

1. **The Art of Luxury Timepieces** (January 2025) - Fashion & Accessories
2. **Premium Skincare Routine** (March 2025) - Health & Beauty
3. **Luxury Home Automation** (May 2025) - Home & Garden
4. **Ultimate Maldives Experience** (June 2025) - Travel & Accommodation
5. **Premium Credit Cards Guide** (August 2025) - Finance & Insurance

## 🎨 Design Features

- **Color Scheme**: 
  - Luxury Gold (#D4AF37)
  - Dark Charcoal (#36454F)
  - Pearl White (#F8F6F0)
  - Cream (#F5F5DC)

- **Typography**:
  - Headings: Playfair Display (serif)
  - Body: Inter (sans-serif)

- **Animations**:
  - Smooth page transitions
  - Hover effects on cards and buttons
  - Scroll-triggered animations
  - Interactive navigation

## 🔧 Technologies Used

- **Framework**: Next.js 14 (React)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Images**: Unsplash (high-quality, realistic images)
- **Language**: TypeScript
- **Font**: Google Fonts (Playfair Display, Inter)

## 📱 Pages Overview

### Home Page
- Hero section with animated scroll indicator
- Category showcase with images
- Featured articles carousel
- Newsletter subscription CTA

### Blog Page
- Search functionality
- Category filtering
- Pagination (6 posts per page)
- Article cards with images and excerpts

### Article Detail Pages
- Full article content with formatted text
- Image gallery (up to 4 additional images)
- Product recommendations with ratings
- Social media sharing buttons
- Related articles section
- Tags and author information

### About Page
- Company story and mission
- Core values showcase
- Expert team profiles
- Community CTA

### Contact Page
- Contact form with validation
- Contact information
- Social media links
- Partnership inquiries section

## 🌐 Social Media Integration

Connected social media platforms:
- Facebook
- Twitter/X
- Instagram
- Pinterest
- LinkedIn
- YouTube

## 📞 Contact Information

- **Email**: hello@unistyleliving.com
- **Phone**: +1 (555) 123-4567
- **Address**: 123 Luxury Avenue, New York, NY 10001

## 📄 License

© 2025 UniStyleLiving. All rights reserved.

## 🎯 Future Enhancements

- User authentication and profiles
- Comment system for articles
- Advanced filtering options
- Newsletter integration
- Multi-language support
- Dark mode toggle
- Backend CMS integration

---

**Built with ❤️ for luxury lifestyle enthusiasts**

