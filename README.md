# 🌊 ShoreSquad

**Rally your crew, track weather, and hit the next beach cleanup with our dope map app!**

ShoreSquad mobilizes young people to clean beaches, using weather and maps for easy planning and social features to make eco-action fun and connected.

---

## 🎨 Brand Identity

### Color Palette
- **Primary**: `#00A8E8` (Bright Ocean Blue) - Energy, action, water
- **Secondary**: `#00C9A7` (Turquoise Green) - Eco-friendly, fresh, coastal
- **Accent**: `#FFD166` (Sunny Yellow) - Optimism, warmth, beach vibes
- **Dark**: `#2B4C7E` (Deep Ocean Blue) - Trust, depth, navigation
- **Light**: `#F4F9FC` (Soft Cloud) - Clean, spacious, modern
- **Alert**: `#FF6B6B` (Coral Red) - Urgency, weather warnings

### Typography
- **Headings**: Poppins (Bold, modern, friendly)
- **Body**: Inter (Clean, readable, professional)

---

## ⚡ Features

### Current Implementation
- ✅ Responsive mobile-first design
- ✅ Interactive navigation with smooth scrolling
- ✅ Animated statistics counters
- ✅ Beach cleanup event cards with filtering
- ✅ Geolocation integration
- ✅ Weather widget with mock data
- ✅ User profile and achievements system
- ✅ Bottom navigation for mobile
- ✅ ARIA labels for accessibility
- ✅ High contrast for sunlight readability

### Planned Features
- 🗺️ Interactive map with Leaflet.js or Mapbox GL
- 🌤️ Real-time weather API integration (OpenWeatherMap)
- 📱 Progressive Web App (PWA) with offline support
- 👥 Social sharing for cleanup events
- 🏆 Gamification: points, badges, leaderboards
- 🔔 Push notifications for nearby cleanups
- 📸 Photo upload for cleanup verification
- 📊 Impact dashboard with trash collection stats

---

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) VS Code extension (recommended)
- Git for version control

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd ShoreSquad
   ```

2. **Open in VS Code**
   ```bash
   code .
   ```

3. **Launch with Live Server**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Site will open at `http://localhost:5500`

### Project Structure
```
ShoreSquad/
├── index.html          # Main HTML file with semantic structure
├── css/
│   └── styles.css      # Complete styling with CSS variables
├── js/
│   └── app.js          # Interactive features and app logic
├── .vscode/
│   └── settings.json   # Live Server configuration
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

---

## 💻 Technical Stack

### Frontend
- **HTML5**: Semantic markup, accessibility features
- **CSS3**: CSS Grid, Flexbox, custom properties, animations
- **JavaScript (ES6+)**: Modules, async/await, modern APIs

### APIs (Ready to Integrate)
- **Geolocation API**: Find nearby beaches
- **Intersection Observer API**: Lazy loading, scroll animations
- **Local Storage API**: Save user preferences
- **Service Worker API**: PWA offline support

### Recommended Integrations
- **Leaflet.js** or **Mapbox GL**: Interactive maps
- **OpenWeatherMap API**: Real-time weather data
- **Firebase** or **Supabase**: Backend, authentication, database
- **Cloudinary**: Image optimization and storage

---

## 🎯 UX Design Principles

1. **Mobile-First**: Designed for on-location use at beaches
2. **One-Thumb Navigation**: Bottom nav for easy mobile reach
3. **High Contrast**: Readable in bright sunlight conditions
4. **Large Touch Targets**: Minimum 44x44px (Apple HIG standard)
5. **Progressive Disclosure**: Essential info first, details on demand
6. **Instant Feedback**: Loading states, smooth animations
7. **Accessibility**: ARIA labels, keyboard navigation, screen reader support
8. **Gamification**: Points and badges to drive engagement

---

## 🧪 Development

### Run Development Server
```bash
# Using Live Server in VS Code (Ctrl+Shift+P > Live Server: Open)
# Or use Python's built-in server:
python -m http.server 8000
```

### Git Workflow
```bash
# Check status
git status

# Create feature branch
git checkout -b feature/new-feature

# Stage changes
git add .

# Commit with descriptive message
git commit -m "Add: Description of changes"

# Push to remote
git push origin feature/new-feature
```

---

## 🌐 Browser Support

- Chrome/Edge (latest 2 versions) ✅
- Firefox (latest 2 versions) ✅
- Safari (latest 2 versions) ✅
- Mobile browsers (iOS Safari, Chrome Mobile) ✅

---

## 📱 Progressive Web App

To enable PWA features:

1. Create `manifest.json` for app metadata
2. Create `sw.js` (Service Worker) for offline caching
3. Add icons in various sizes (192x192, 512x512)
4. Uncomment `registerServiceWorker()` in `js/app.js`

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📄 License

This project is created for educational purposes.

---

## 🙏 Acknowledgments

- Ocean conservation organizations worldwide
- Youth environmental activists
- Open source community

---

## 📞 Contact

For questions or collaboration:
- **Email**: contact@shoresquad.eco (example)
- **Instagram**: @shoresquad (example)

---

**Made with 💙 for cleaner beaches and healthier oceans**
