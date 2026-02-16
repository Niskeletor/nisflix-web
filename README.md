# NISFLIX Web Customizations

🎬 **Netflix-style UI enhancements for Jellyfin media server**

Transform your Jellyfin instance into a pixel-perfect Netflix-like experience with progressive CSS/JS enhancements.

## 🏗️ Project Structure

```
nisflix-web/
├── src/
│   ├── css/
│   │   ├── phase1-foundation.css     # Colors & typography
│   │   ├── phase2-navigation.css     # Header & navigation
│   │   ├── phase3-animations.css     # Micro-interactions
│   │   └── phase4-layout.css         # Content presentation
│   ├── js/
│   │   ├── netflix-splash-n.js       # Custom splash animation
│   │   ├── injection-loader.js       # CSS/JS injection system
│   │   └── enhancements.js           # UI behavior enhancements
│   └── assets/
│       ├── fonts/                    # Netflix-accurate fonts
│       └── images/                   # Brand assets
├── dist/
│   ├── nisflix-complete.css          # Combined production CSS
│   └── nisflix-complete.js           # Combined production JS
├── docs/
│   ├── installation.md               # Setup instructions
│   ├── customization.md              # Customization guide
│   └── troubleshooting.md            # Common issues
└── scripts/
    ├── build.sh                      # Build production files
    └── deploy.sh                     # Deploy to Jellyfin
```

## 🎯 Transformation Phases

### Phase 1: Foundation ✨
- **Netflix color accuracy**: `#e50914` signature red
- **Typography**: Inter + Bebas Neue font stack
- **Background system**: Netflix dark theme (`#141414`)

### Phase 2: Navigation 🧭
- **Header design**: 70px gradient header with smooth scroll effects
- **Navigation styling**: Netflix-style menu with hover states
- **Responsive behavior**: Mobile-first progressive enhancement

### Phase 3: Animations 🎭
- **Splash screen**: Custom NISFLIX loading animation
- **Micro-interactions**: Card hovers, button effects
- **Smooth transitions**: Netflix-style UI fluidity

### Phase 4: Content Layout 📺
- **Row optimization**: Perfect spacing and alignment
- **Card presentation**: Netflix hover and focus effects
- **Overall cohesion**: Complete visual transformation

## 🚀 Quick Start

1. **Installation**
   ```bash
   # Clone repository
   git clone https://github.com/landsraad-homelab/nisflix-web
   cd nisflix-web

   # Build production files
   ./scripts/build.sh
   ```

2. **Jellyfin Integration**
   - Install Custom CSS plugin in Jellyfin
   - Copy `dist/nisflix-complete.css` to Jellyfin custom CSS
   - Install JavaScript plugin and add `dist/nisflix-complete.js`

3. **Customization**
   - Modify files in `src/` directory
   - Run build script to regenerate production files
   - Reload Jellyfin to see changes

## 🔧 Technical Details

### Target Environment
- **Jellyfin Version**: 10.11.6+
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **Mobile Support**: Responsive design included
- **Plugin Dependencies**: Custom CSS plugin, JavaScript plugin

### Design System
- **Primary Color**: `#e50914` (Netflix Red)
- **Background**: `#141414` (Netflix Dark)
- **Typography**: Inter (UI), Bebas Neue (Branding)
- **Animations**: 0.2s ease-out transitions

### Performance
- **CSS Size**: ~50KB minified
- **JS Size**: ~25KB minified
- **Load Impact**: <100ms additional load time
- **Memory**: Minimal overhead

## 📋 Installation Requirements

- Jellyfin server with admin access
- Custom CSS plugin installed
- JavaScript plugin installed (optional for animations)
- Modern web browser for testing

## 🎬 Servers

- **Staging**: `stilgar@192.168.45.181:8097` (jellyfin-stg)
- **Production**: `stilgar@192.168.45.181:8098` (jellyfin-dev)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/awesome-enhancement`)
3. Test changes on staging server
4. Commit changes (`git commit -am 'Add awesome enhancement'`)
5. Push to branch (`git push origin feature/awesome-enhancement`)
6. Create Pull Request

## 📄 License

MIT License - Feel free to customize for your own homelab!

---

*🚀 "The spice must flow... and so must the Netflix aesthetic!" - SAL-9000*

**Part of the Landsraad Homelab Digital Empire** 🏜️