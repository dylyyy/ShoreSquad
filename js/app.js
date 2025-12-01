// ================================
// ShoreSquad - JavaScript App
// Interactive features for beach cleanup coordination
// ================================

// ========== App State Management ==========
const AppState = {
    currentLocation: null,
    cleanups: [],
    userProfile: {
        points: 0,
        cleanupsCompleted: 0,
        squadSize: 0
    },
    weatherData: null,
    isMapInitialized: false
};

// ========== DOM Elements ==========
const DOM = {
    // Navigation
    mobileMenuToggle: document.querySelector('.mobile-menu-toggle'),
    navMenu: document.querySelector('.nav-menu'),
    navLinks: document.querySelectorAll('.nav-link'),
    bottomNavItems: document.querySelectorAll('.bottom-nav-item'),
    
    // Hero Section
    findCleanupBtn: document.getElementById('findCleanupBtn'),
    createCleanupBtn: document.getElementById('createCleanupBtn'),
    heroStats: document.querySelectorAll('.stat-number'),
    
    // Cleanups Section
    filterBtns: document.querySelectorAll('.filter-btn'),
    cleanupsGrid: document.getElementById('cleanupsGrid'),
    
    // Map Section
    map: document.getElementById('map'),
    enableMapBtn: document.getElementById('enableMapBtn'),
    locateBtn: document.getElementById('locateBtn'),
    
    // Weather Section
    weatherWidget: document.getElementById('weatherWidget'),
    
    // Squad Section
    userPoints: document.getElementById('userPoints'),
    cleanupsCompleted: document.getElementById('cleanupsCompleted'),
    squadSize: document.getElementById('squadSize'),
    achievementsGrid: document.getElementById('achievementsGrid'),
    
    // Loading
    loadingOverlay: document.getElementById('loadingOverlay')
};

// ========== Utility Functions ==========

/**
 * Show loading overlay
 */
function showLoading() {
    if (DOM.loadingOverlay) {
        DOM.loadingOverlay.style.display = 'flex';
    }
}

/**
 * Hide loading overlay
 */
function hideLoading() {
    if (DOM.loadingOverlay) {
        DOM.loadingOverlay.style.display = 'none';
    }
}

/**
 * Animate number counter
 */
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

/**
 * Smooth scroll to section
 */
function smoothScroll(targetId) {
    const target = document.querySelector(targetId);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/**
 * Format date to readable string
 */
function formatDate(date) {
    const options = { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(date).toLocaleDateString('en-US', options);
}

/**
 * Calculate distance between two coordinates (Haversine formula)
 */
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

// ========== Mobile Menu ==========
function initMobileMenu() {
    if (DOM.mobileMenuToggle && DOM.navMenu) {
        DOM.mobileMenuToggle.addEventListener('click', () => {
            const isExpanded = DOM.mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            DOM.mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
            DOM.navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        DOM.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                DOM.navMenu.classList.remove('active');
                DOM.mobileMenuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }
}

// ========== Navigation Active State ==========
function initNavigation() {
    // Handle navigation link clicks
    const allNavLinks = [...DOM.navLinks, ...DOM.bottomNavItems];
    
    allNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                smoothScroll(href);
                
                // Update active state
                allNavLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Update corresponding bottom nav if exists
                const targetId = href.substring(1);
                DOM.bottomNavItems.forEach(item => {
                    if (item.getAttribute('href') === href) {
                        item.classList.add('active');
                    }
                });
            }
        });
    });
    
    // Update active state on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                allNavLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        allNavLinks.forEach(l => l.classList.remove('active'));
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('section[id]').forEach(section => {
        observer.observe(section);
    });
}

// ========== Hero Stats Animation ==========
function initHeroStats() {
    // Animate counters when they come into view
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                DOM.heroStats.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-count'));
                    animateCounter(stat, target);
                });
                statsObserver.disconnect();
            }
        });
    }, { threshold: 0.5 });
    
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        statsObserver.observe(heroSection);
    }
}

// ========== Mock Data ==========
function getMockCleanups() {
    return [
        {
            id: 1,
            title: "East Coast Beach Cleanup",
            location: "East Coast Park, Area C",
            date: new Date(Date.now() + 86400000), // Tomorrow
            time: "8:00 AM - 11:00 AM",
            image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400",
            weather: "☀️ 28°C",
            participants: 24,
            lat: 1.3010,
            lng: 103.9280
        },
        {
            id: 2,
            title: "Sentosa Beach Squad",
            location: "Siloso Beach, Sentosa",
            date: new Date(Date.now() + 172800000), // 2 days
            time: "7:00 AM - 10:00 AM",
            image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400",
            weather: "⛅ 27°C",
            participants: 18,
            lat: 1.2494,
            lng: 103.8303
        },
        {
            id: 3,
            title: "Changi Beach Morning",
            location: "Changi Beach Park",
            date: new Date(Date.now() + 259200000), // 3 days
            time: "6:30 AM - 9:30 AM",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400",
            weather: "🌤️ 26°C",
            participants: 32,
            lat: 1.3910,
            lng: 103.9874
        }
    ];
}

// ========== Cleanups Management ==========
function renderCleanupCard(cleanup) {
    const today = new Date();
    const cleanupDate = new Date(cleanup.date);
    const daysUntil = Math.ceil((cleanupDate - today) / 86400000);
    
    let badge = '';
    if (daysUntil === 0) badge = 'Today';
    else if (daysUntil === 1) badge = 'Tomorrow';
    else if (daysUntil <= 7) badge = `In ${daysUntil} days`;
    
    return `
        <div class="cleanup-card" data-id="${cleanup.id}">
            <div class="cleanup-image" style="background-image: url('${cleanup.image}')">
                ${badge ? `<span class="cleanup-badge">${badge}</span>` : ''}
            </div>
            <div class="cleanup-content">
                <h3 class="cleanup-title">${cleanup.title}</h3>
                <p class="cleanup-location">📍 ${cleanup.location}</p>
                <p class="cleanup-time">⏰ ${cleanup.time}</p>
                <div class="cleanup-meta">
                    <span class="cleanup-weather">${cleanup.weather}</span>
                    <span class="cleanup-participants">👥 ${cleanup.participants} joined</span>
                </div>
                <button class="btn btn-join" onclick="joinCleanup(${cleanup.id})">Join Cleanup</button>
            </div>
        </div>
    `;
}

function renderCleanups(filter = 'all') {
    if (!DOM.cleanupsGrid) return;
    
    let cleanups = AppState.cleanups;
    const today = new Date();
    
    // Apply filters
    if (filter === 'today') {
        cleanups = cleanups.filter(c => {
            const date = new Date(c.date);
            return date.toDateString() === today.toDateString();
        });
    } else if (filter === 'week') {
        const weekFromNow = new Date(today.getTime() + 7 * 86400000);
        cleanups = cleanups.filter(c => {
            const date = new Date(c.date);
            return date <= weekFromNow;
        });
    } else if (filter === 'nearby') {
        if (AppState.currentLocation) {
            cleanups = cleanups.filter(c => {
                const distance = calculateDistance(
                    AppState.currentLocation.latitude,
                    AppState.currentLocation.longitude,
                    c.lat,
                    c.lng
                );
                return distance <= 10; // Within 10km
            }).sort((a, b) => {
                const distA = calculateDistance(AppState.currentLocation.latitude, AppState.currentLocation.longitude, a.lat, a.lng);
                const distB = calculateDistance(AppState.currentLocation.latitude, AppState.currentLocation.longitude, b.lat, b.lng);
                return distA - distB;
            });
        }
    }
    
    if (cleanups.length === 0) {
        DOM.cleanupsGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 2rem;">No cleanups found for this filter.</p>';
    } else {
        DOM.cleanupsGrid.innerHTML = cleanups.map(renderCleanupCard).join('');
    }
}

function initCleanupFilters() {
    DOM.filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            DOM.filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Render filtered cleanups
            const filter = btn.getAttribute('data-filter');
            renderCleanups(filter);
        });
    });
}

// Global function for join button
window.joinCleanup = function(id) {
    alert(`Joining cleanup #${id}! This would integrate with your backend API.`);
    // In production: Send API request to join cleanup
};

// ========== Geolocation ==========
function requestLocation() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Geolocation not supported'));
            return;
        }
        
        showLoading();
        navigator.geolocation.getCurrentPosition(
            (position) => {
                AppState.currentLocation = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                };
                hideLoading();
                resolve(AppState.currentLocation);
            },
            (error) => {
                hideLoading();
                reject(error);
            },
            {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 0
            }
        );
    });
}

// ========== Map Initialization ==========
function initMap() {
    // Map is now embedded via Google Maps iframe
    // The locate button opens Google Maps with the location
    // The directions button provides navigation to the cleanup spot
    console.log('📍 Map initialized with Pasir Ris Beach cleanup location');
}

// ========== Weather Integration ==========
/**
 * Map weather forecast to emoji icons
 */
function getWeatherIcon(forecast) {
    const forecastLower = forecast.toLowerCase();
    if (forecastLower.includes('thundery') || forecastLower.includes('thunder')) return '⛈️';
    if (forecastLower.includes('heavy rain') || forecastLower.includes('heavy showers')) return '🌧️';
    if (forecastLower.includes('rain') || forecastLower.includes('showers')) return '🌦️';
    if (forecastLower.includes('cloudy')) return '☁️';
    if (forecastLower.includes('partly cloudy')) return '⛅';
    if (forecastLower.includes('fair') || forecastLower.includes('sunny')) return '☀️';
    if (forecastLower.includes('hazy')) return '🌫️';
    return '🌤️';
}

/**
 * Get weather description for cleanup
 */
function getCleanupWeatherDescription(forecast) {
    const forecastLower = forecast.toLowerCase();
    if (forecastLower.includes('thundery') || forecastLower.includes('heavy rain')) {
        return 'Not ideal for cleanup - stay safe!';
    }
    if (forecastLower.includes('rain') || forecastLower.includes('showers')) {
        return 'Light rain possible - bring a jacket!';
    }
    if (forecastLower.includes('cloudy') || forecastLower.includes('partly cloudy')) {
        return 'Good weather for cleanup!';
    }
    if (forecastLower.includes('fair') || forecastLower.includes('sunny')) {
        return 'Perfect for cleanup!';
    }
    return 'Check weather before heading out!';
}

async function fetchWeather() {
    try {
        // Fetch 4-day weather forecast from data.gov.sg (NEA)
        const response = await fetch('https://api-open.data.gov.sg/v2/real-time/api/four-day-outlook');
        
        if (!response.ok) {
            throw new Error('Weather API request failed');
        }
        
        const data = await response.json();
        
        // Parse the API response
        const forecasts = data.data.records;
        
        if (!forecasts || forecasts.length === 0) {
            throw new Error('No weather data available');
        }
        
        // Get current/today's weather (first forecast)
        const currentForecast = forecasts[0];
        const currentTemp = currentForecast.temperature?.high || 30;
        const currentIcon = getWeatherIcon(currentForecast.forecast || 'Fair');
        const currentDesc = getCleanupWeatherDescription(currentForecast.forecast || 'Fair');
        
        // Format forecast data for display
        const formattedForecast = forecasts.slice(0, 4).map(record => {
            const date = new Date(record.date);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            
            return {
                day: dayName,
                date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                icon: getWeatherIcon(record.forecast),
                temp: record.temperature?.high || 30,
                tempLow: record.temperature?.low || 25,
                forecast: record.forecast,
                humidity: record.humidity?.high || 85
            };
        });
        
        return {
            current: {
                temp: currentTemp,
                description: currentDesc,
                icon: currentIcon,
                forecast: currentForecast.forecast
            },
            forecast: formattedForecast,
            source: 'NEA Singapore (data.gov.sg)'
        };
        
    } catch (error) {
        console.error('Weather fetch error:', error);
        
        // Fallback to mock data if API fails
        const today = new Date();
        const mockForecast = [];
        
        for (let i = 0; i < 4; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() + i);
            mockForecast.push({
                day: date.toLocaleDateString('en-US', { weekday: 'short' }),
                date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                icon: i % 3 === 0 ? '☀️' : (i % 3 === 1 ? '⛅' : '🌤️'),
                temp: 28 + (i % 3),
                tempLow: 24 + (i % 2),
                forecast: 'Fair (Warm)',
                humidity: 75
            });
        }
        
        return {
            current: {
                temp: 28,
                description: "Weather data temporarily unavailable",
                icon: "☀️",
                forecast: "Fair weather expected"
            },
            forecast: mockForecast,
            source: 'Mock data (API unavailable)'
        };
    }
}

async function renderWeather() {
    if (!DOM.weatherWidget) return;
    
    try {
        const weather = await fetchWeather();
        AppState.weatherData = weather;
        
        // Update current weather display
        const currentHTML = `
            <div class="weather-current">
                <div class="weather-icon">${weather.current.icon}</div>
                <div class="weather-temp">${weather.current.temp}°C</div>
                <div class="weather-desc">${weather.current.description}</div>
                <div class="weather-forecast-label">${weather.current.forecast}</div>
            </div>
        `;
        
        // Create forecast cards with enhanced information
        const forecastHTML = weather.forecast.map(day => `
            <div class="weather-forecast-card">
                <div class="forecast-day">${day.day}</div>
                <div class="forecast-date">${day.date}</div>
                <div class="forecast-icon">${day.icon}</div>
                <div class="forecast-temp-high">${day.temp}°C</div>
                <div class="forecast-temp-low">${day.tempLow}°C</div>
                <div class="forecast-label">${day.forecast}</div>
                <div class="forecast-humidity">💧 ${day.humidity}%</div>
            </div>
        `).join('');
        
        // Add data source attribution
        const sourceHTML = `
            <div class="weather-source">
                <small>Data source: ${weather.source}</small>
            </div>
        `;
        
        DOM.weatherWidget.innerHTML = currentHTML + `
            <div class="weather-forecast-grid">
                ${forecastHTML}
            </div>
            ${sourceHTML}
        `;
        
        console.log('✅ Weather data loaded successfully');
    } catch (error) {
        console.error('Weather render error:', error);
        DOM.weatherWidget.innerHTML = `
            <div class="weather-error">
                <p>⚠️ Unable to load weather data</p>
                <small>Please check your internet connection</small>
            </div>
        `;
    }
}

// ========== Squad Stats ==========
function initSquadStats() {
    // Load from localStorage or use defaults
    const savedProfile = localStorage.getItem('shoreSquadProfile');
    if (savedProfile) {
        AppState.userProfile = JSON.parse(savedProfile);
    } else {
        // Demo data
        AppState.userProfile = {
            points: 2450,
            cleanupsCompleted: 12,
            squadSize: 34
        };
    }
    
    // Animate stats
    if (DOM.userPoints) animateCounter(DOM.userPoints, AppState.userProfile.points, 1500);
    if (DOM.cleanupsCompleted) animateCounter(DOM.cleanupsCompleted, AppState.userProfile.cleanupsCompleted, 1500);
    if (DOM.squadSize) animateCounter(DOM.squadSize, AppState.userProfile.squadSize, 1500);
    
    // Render achievements
    renderAchievements();
}

function renderAchievements() {
    if (!DOM.achievementsGrid) return;
    
    const achievements = [
        { icon: "🏆", title: "First Cleanup", unlocked: true },
        { icon: "⭐", title: "Squad Leader", unlocked: true },
        { icon: "🌊", title: "Beach Guardian", unlocked: true },
        { icon: "🔥", title: "10 Cleanups", unlocked: true },
        { icon: "💎", title: "Elite Member", unlocked: false },
        { icon: "👑", title: "Legend", unlocked: false }
    ];
    
    DOM.achievementsGrid.innerHTML = achievements.map(achievement => `
        <div style="
            text-align: center;
            padding: 1rem;
            background: ${achievement.unlocked ? 'linear-gradient(135deg, #00A8E8, #00C9A7)' : '#e5e5e5'};
            border-radius: 12px;
            transition: transform 0.25s ease;
            cursor: pointer;
            ${achievement.unlocked ? 'opacity: 1;' : 'opacity: 0.5;'}
        " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
            <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">${achievement.icon}</div>
            <div style="font-size: 0.75rem; font-weight: 600; color: ${achievement.unlocked ? 'white' : '#666'};">
                ${achievement.title}
            </div>
        </div>
    `).join('');
}

// ========== Hero CTA Buttons ==========
function initHeroButtons() {
    if (DOM.findCleanupBtn) {
        DOM.findCleanupBtn.addEventListener('click', () => {
            smoothScroll('#cleanups');
        });
    }
    
    if (DOM.createCleanupBtn) {
        DOM.createCleanupBtn.addEventListener('click', () => {
            alert('Create Cleanup form would open here! This connects to your backend API.');
            // In production: Open modal or navigate to create cleanup page
        });
    }
}

// ========== Local Storage ==========
function saveToLocalStorage() {
    localStorage.setItem('shoreSquadProfile', JSON.stringify(AppState.userProfile));
}

// ========== Service Worker Registration (PWA) ==========
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered:', registration);
                })
                .catch(error => {
                    console.log('SW registration failed:', error);
                });
        });
    }
}

// ========== Lazy Loading Images ==========
function initLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========== Performance Optimization ==========
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========== App Initialization ==========
async function initApp() {
    console.log('🌊 ShoreSquad App Initializing...');
    
    // Ensure loading is hidden
    hideLoading();
    
    // Load mock data
    AppState.cleanups = getMockCleanups();
    
    // Initialize features
    initMobileMenu();
    initNavigation();
    initHeroStats();
    initHeroButtons();
    initCleanupFilters();
    initMap();
    initSquadStats();
    initLazyLoading();
    
    // Render initial data
    renderCleanups();
    await renderWeather();
    
    // Register service worker for PWA
    // registerServiceWorker(); // Uncomment when sw.js is created
    
    console.log('✅ ShoreSquad App Ready!');
}

// ========== Event Listeners ==========
document.addEventListener('DOMContentLoaded', initApp);

// Save data before page unload
window.addEventListener('beforeunload', saveToLocalStorage);

// Handle online/offline status
window.addEventListener('online', () => {
    console.log('🟢 Back online');
    // Sync any pending data
});

window.addEventListener('offline', () => {
    console.log('🔴 Offline mode');
    // Show offline indicator
});

// ========== Export for testing (if needed) ==========
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AppState,
        calculateDistance,
        formatDate,
        animateCounter
    };
}
