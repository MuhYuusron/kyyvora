# 📁 Folder Structure Documentation

Dokumentasi lengkap struktur folder Kyyvora Website project.

## 🌳 Complete Directory Tree

```
kyyvora-website/
│
├── 📂 docs/                           # Dokumentasi project
│   ├── ADMIN_GUIDE.md                 # Panduan menggunakan Admin Panel
│   ├── CHANGELOG.md                   # Riwayat perubahan dan versioning
│   ├── CONTRIBUTING.md                # Panduan kontribusi untuk developers
│   ├── DEPLOYMENT.md                  # Panduan deployment ke berbagai platform
│   ├── FOLDER_STRUCTURE.md            # Dokumentasi ini
│   ├── IMAGE_GUIDE.md                 # Panduan mengelola image assets
│   └── PROJECT_SUMMARY.md             # Ringkasan dan overview project
│
├── 📂 public/                         # Static assets yang di-serve langsung
│   ├── 📂 assets/                     # Organized assets
│   │   └── 📂 images/                 # Image assets
│   │       ├── logo.png               # Logo perusahaan
│   │       ├── about.png              # Gambar About section
│   │       ├── about-kyyvora.png      # Alternative About image
│   │       └── README.md              # Panduan image assets
│   │
│   ├── favicon.ico                    # Website favicon
│   ├── logo192.png                    # PWA icon 192x192
│   ├── logo512.png                    # PWA icon 512x512
│   ├── manifest.json                  # PWA manifest
│   ├── robots.txt                     # Search engine directives
│   └── index.html                     # HTML template utama
│
├── 📂 src/                            # Source code aplikasi
│   ├── 📂 components/                 # React components
│   │   ├── Header.js                  # Navbar component
│   │   ├── Hero.js                    # Hero section dengan animasi
│   │   ├── Hero.css                   # Hero section styles
│   │   ├── Services.js                # Services showcase
│   │   ├── Services.css               # Services styles
│   │   ├── About.js                   # About section
│   │   ├── About.css                  # About styles
│   │   ├── Contact.js                 # Contact information
│   │   ├── Contact.css                # Contact styles
│   │   ├── Footer.js                  # Footer component
│   │   ├── Footer.css                 # Footer styles
│   │   ├── LoadingScreen.js           # Loading animation
│   │   ├── LoadingScreen.css          # Loading styles
│   │   ├── ScrollToTop.js             # Scroll to top button
│   │   ├── ScrollToTop.css            # Scroll button styles
│   │   ├── Notification.js            # Toast notification system
│   │   ├── Notification.css           # Notification styles
│   │   ├── Ballpit.js                 # 3D ball animation (Three.js)
│   │   └── ProtectedRoute.js          # Route protection untuk admin
│   │
│   ├── 📂 pages/                      # Page components
│   │   ├── Home.js                    # Homepage dengan semua sections
│   │   ├── AdminLogin.js              # Admin login page
│   │   ├── AdminLogin.css             # Login page styles
│   │   ├── AdminDashboard.js          # Admin dashboard untuk edit content
│   │   └── AdminDashboard.css         # Dashboard styles
│   │
│   ├── 📂 context/                    # Context API untuk state management
│   │   └── ContentContext.js          # Global content state & functions
│   │
│   ├── App.js                         # Main app component dengan routing
│   ├── App.css                        # Global app styles
│   ├── index.js                       # React entry point
│   ├── index.css                      # Global CSS & variables
│   ├── logo.svg                       # React logo (default)
│   ├── setupTests.js                  # Test configuration
│   └── reportWebVitals.js             # Performance monitoring
│
├── 📂 node_modules/                   # Dependencies (auto-generated)
│
├── .editorconfig                      # Editor configuration
├── .env.example                       # Environment variables template
├── .gitignore                         # Git ignore rules
├── .prettierrc                        # Prettier configuration
├── .prettierignore                    # Prettier ignore rules
├── package.json                       # Project metadata & dependencies
├── package-lock.json                  # Locked versions of dependencies
└── README.md                          # Main project documentation

```

## 📋 Folder Descriptions

### `/docs` - Documentation
Semua dokumentasi project dikumpulkan di sini untuk kemudahan akses dan maintainability.

**Files:**
- `ADMIN_GUIDE.md` - Tutorial lengkap Admin Panel
- `CHANGELOG.md` - Version history dan updates
- `CONTRIBUTING.md` - Guidelines untuk contributors
- `DEPLOYMENT.md` - Deployment instructions
- `IMAGE_GUIDE.md` - Image management guide
- `PROJECT_SUMMARY.md` - Project overview
- `FOLDER_STRUCTURE.md` - File ini

### `/public` - Static Assets
Files yang di-serve langsung tanpa processing oleh webpack.

**Struktur:**
- `/assets/images/` - Semua gambar organized dalam satu tempat
- `favicon.ico` - Browser tab icon
- `logo192.png`, `logo512.png` - PWA icons
- `manifest.json` - PWA configuration
- `robots.txt` - SEO directives
- `index.html` - HTML template

**Note:** Files di `public/` dapat diakses dengan path absolute:
```html
<img src="/assets/images/logo.png" alt="Logo" />
```

### `/src` - Source Code
Main application code dengan component-based architecture.

#### `/src/components` - Reusable Components
UI components yang dapat digunakan di berbagai pages.

**Layout Components:**
- `Header.js` - Navigation bar
- `Footer.js` - Footer dengan copyright

**Section Components:**
- `Hero.js` - Landing section dengan CTA
- `Services.js` - Service cards dengan animasi
- `About.js` - Company information
- `Contact.js` - Contact information & links

**Utility Components:**
- `LoadingScreen.js` - Loading animation
- `ScrollToTop.js` - Scroll to top button
- `Notification.js` - Toast notifications
- `Ballpit.js` - 3D animation (Three.js)
- `ProtectedRoute.js` - Route authentication

#### `/src/pages` - Page Components
Full page components yang di-route oleh React Router.

- `Home.js` - Homepage (combines all sections)
- `AdminLogin.js` - Login page untuk admin
- `AdminDashboard.js` - Admin panel untuk edit content

#### `/src/context` - State Management
Global state management menggunakan React Context API.

- `ContentContext.js` - Manages editable content (hero, services, about, contact)

**Provides:**
- `content` - Current content state
- `updateContent` - Function untuk update content
- `login` - Authentication function
- `logout` - Logout function
- `isAuthenticated` - Auth status

## 🗂️ File Naming Conventions

### Components
```
ComponentName.js         # Component logic
ComponentName.css        # Component styles
```

**Example:**
```
Hero.js
Hero.css
```

### Pages
```
PageName.js              # Page component
PageName.css             # Page styles
```

**Example:**
```
AdminLogin.js
AdminLogin.css
```

## 📊 Import Paths

### Absolute vs Relative

**Relative Imports (Preferred for local files):**
```javascript
import Hero from './components/Hero';
import ContentContext from './context/ContentContext';
```

**Absolute Imports (For external packages):**
```javascript
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
```

### Public Assets
```javascript
// In JSX
<img src="/assets/images/logo.png" alt="Logo" />

// In CSS
background-image: url('/assets/images/about.png');
```

## 🎯 Best Practices

### Component Organization
1. **One component per file**
2. **Colocate styles** with components
3. **Group related components** in subfolders if needed
4. **Keep components focused** - single responsibility

### File Structure Rules
1. **docs/** - Semua dokumentasi
2. **public/assets/** - Semua static files
3. **src/components/** - Reusable UI components
4. **src/pages/** - Full page components
5. **src/context/** - Global state management

### Naming Guidelines
1. **PascalCase** - Components (Hero.js, AdminLogin.js)
2. **camelCase** - Utilities, contexts (contentContext.js)
3. **kebab-case** - CSS files, assets (hero-banner.png)
4. **UPPERCASE** - Documentation (README.md, CHANGELOG.md)

## 🔄 Adding New Features

### New Component
```bash
# 1. Create component file
src/components/NewComponent.js

# 2. Create styles
src/components/NewComponent.css

# 3. Import in parent
import NewComponent from './components/NewComponent';
```

### New Page
```bash
# 1. Create page
src/pages/NewPage.js
src/pages/NewPage.css

# 2. Add route in App.js
<Route path="/new-page" element={<NewPage />} />
```

### New Asset
```bash
# 1. Add file to public/assets/images/
public/assets/images/new-image.png

# 2. Use in component
<img src="/assets/images/new-image.png" alt="Description" />
```

## 📝 Notes

- **node_modules/** - Generated, never edit manually
- **build/** - Generated on `npm run build`
- **.env** - Never commit (use .env.example)
- Keep **docs/** up to date dengan changes

## 🔗 Related Documentation

- [Main README](../README.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Admin Guide](ADMIN_GUIDE.md)

---

© 2024 KYYVORA
