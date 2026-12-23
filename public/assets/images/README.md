# Image Assets

This folder contains all image assets used in the Kyyvora website.

## 📁 Structure

```
images/
├── logo.png              # Company logo for navbar (200x200 to 500x500px, transparent PNG)
├── about.png             # Image for About section (800x600 to 1200x900px)
└── about-kyyvora.png     # Alternative About section image
```

## 📋 Image Guidelines

### Logo (logo.png)
- **Purpose:** Navbar branding
- **Size:** 200×200px - 500×500px
- **Format:** PNG with transparent background (required)
- **Display:** Auto-scaled to 60px height
- **Notes:** Must have good contrast with white background

### About Images
- **Purpose:** About section visual content
- **Size:** 800×600px - 1200×900px (recommended)
- **Format:** PNG or JPG
- **Notes:** Optimize for web to improve loading speed

## 🚀 Adding New Images

1. Prepare your image files with appropriate names
2. Place files in this folder: `public/assets/images/`
3. Restart the development server if running
4. Clear browser cache (Ctrl+F5)

## 🎨 Optimization Tips

- Compress images using tools like TinyPNG or ImageOptim
- Use WebP format for better compression (when browser support is not a concern)
- Keep file sizes under 500KB for optimal performance
- Use transparent PNG for logos
- Use JPG for photos/complex images

## 📝 Notes

- Images in the `public` folder are served as static assets
- Path in code: `/assets/images/filename.png`
- Changes to public folder require server restart during development

---

© 2024 KYYVORA
