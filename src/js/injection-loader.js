/*
 * NISFLIX Injection Loader
 * Intelligent CSS/JS injection system for Jellyfin integration
 *
 * Handles:
 * - Progressive enhancement loading
 * - Jellyfin API readiness detection
 * - Phase management
 * - Error recovery
 */

class NisflixInjectionLoader {
    constructor() {
        this.loadedPhases = new Set();
        this.isJellyfinReady = false;
        this.maxRetries = 10;
        this.retryCount = 0;
        this.checkInterval = 100; // ms

        // Configuration
        this.config = {
            phases: ['foundation', 'navigation', 'animations', 'layout'],
            baseUrl: '/web/custom/', // Jellyfin custom resource path
            enableSplash: true,
            enableDebug: true
        };

        // Bind methods
        this.init = this.init.bind(this);
        this.checkJellyfinReady = this.checkJellyfinReady.bind(this);
        this.loadPhase = this.loadPhase.bind(this);
        this.injectCSS = this.injectCSS.bind(this);
        this.log = this.log.bind(this);
    }

    init() {
        this.log('🚀 NISFLIX Injection Loader initializing...');

        // Wait for DOM readiness
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.startInjection();
            });
        } else {
            this.startInjection();
        }
    }

    startInjection() {
        this.log('📡 Checking Jellyfin readiness...');
        this.checkJellyfinReady();
    }

    checkJellyfinReady() {
        // Multiple readiness indicators
        const readyChecks = [
            () => typeof window.ApiClient !== 'undefined',
            () => typeof window.Dashboard !== 'undefined',
            () => document.querySelector('.skinHeader'),
            () => document.querySelector('.mainDrawer'),
            () => document.body.classList.contains('layout-desktop') ||
                  document.body.classList.contains('layout-mobile')
        ];

        const readyCount = readyChecks.filter(check => {
            try {
                return check();
            } catch (e) {
                return false;
            }
        }).length;

        if (readyCount >= 3) { // At least 3 indicators must be ready
            this.isJellyfinReady = true;
            this.log('✅ Jellyfin ready! Starting enhancement injection...');
            this.startEnhancement();
        } else if (this.retryCount < this.maxRetries) {
            this.retryCount++;
            this.log(`⏳ Jellyfin not ready (${readyCount}/5 checks passed). Retry ${this.retryCount}/${this.maxRetries}...`);
            setTimeout(() => this.checkJellyfinReady(), this.checkInterval);
        } else {
            this.log('❌ Jellyfin readiness timeout. Attempting graceful degradation...');
            this.startEnhancement(); // Try anyway
        }
    }

    async startEnhancement() {
        try {
            // Show splash animation if enabled
            if (this.config.enableSplash && typeof NetflixSplashN !== 'undefined') {
                this.log('🎬 Starting NISFLIX splash animation...');
                NetflixSplashN.show();
            }

            // Load phases sequentially
            for (const phase of this.config.phases) {
                await this.loadPhase(phase);
            }

            this.log('🎉 NISFLIX enhancement complete!');
            this.markAsLoaded();

        } catch (error) {
            this.log(`❌ Enhancement error: ${error.message}`);
            this.handleError(error);
        }
    }

    async loadPhase(phaseName) {
        if (this.loadedPhases.has(phaseName)) {
            this.log(`⏭️  Phase ${phaseName} already loaded, skipping...`);
            return;
        }

        try {
            this.log(`🔄 Loading phase: ${phaseName}...`);

            // Load CSS for this phase
            await this.injectCSS(`phase${this.getPhaseNumber(phaseName)}-${phaseName}.css`);

            // Load JavaScript if exists
            await this.injectJS(`${phaseName}-enhancements.js`);

            this.loadedPhases.add(phaseName);
            this.log(`✅ Phase ${phaseName} loaded successfully`);

            // Phase-specific post-load actions
            this.executePhaseActions(phaseName);

        } catch (error) {
            this.log(`⚠️  Phase ${phaseName} failed to load: ${error.message}`);
            // Continue with other phases
        }
    }

    async injectCSS(filename) {
        return new Promise((resolve, reject) => {
            // Check if already injected
            if (document.querySelector(`link[href*="${filename}"]`)) {
                resolve();
                return;
            }

            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.type = 'text/css';
            link.href = this.config.baseUrl + filename;

            link.onload = () => {
                this.log(`📄 CSS loaded: ${filename}`);
                resolve();
            };

            link.onerror = () => {
                // Try fallback methods
                this.tryInlineCSSFallback(filename)
                    .then(resolve)
                    .catch(reject);
            };

            document.head.appendChild(link);

            // Timeout fallback
            setTimeout(() => {
                if (!link.sheet) {
                    this.log(`⏰ CSS timeout: ${filename}, trying fallback...`);
                    this.tryInlineCSSFallback(filename)
                        .then(resolve)
                        .catch(reject);
                }
            }, 3000);
        });
    }

    async injectJS(filename) {
        return new Promise((resolve, reject) => {
            // Check if already injected
            if (document.querySelector(`script[src*="${filename}"]`)) {
                resolve();
                return;
            }

            const script = document.createElement('script');
            script.type = 'text/javascript';
            script.src = this.config.baseUrl + filename;

            script.onload = () => {
                this.log(`📜 JS loaded: ${filename}`);
                resolve();
            };

            script.onerror = () => {
                this.log(`⚠️  JS failed to load: ${filename}`);
                resolve(); // Don't fail the entire process for optional JS
            };

            document.head.appendChild(script);
        });
    }

    async tryInlineCSSFallback(filename) {
        try {
            // Attempt to fetch and inline the CSS
            const response = await fetch(this.config.baseUrl + filename);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const cssText = await response.text();
            const style = document.createElement('style');
            style.type = 'text/css';
            style.textContent = cssText;
            style.setAttribute('data-nisflix-inline', filename);

            document.head.appendChild(style);
            this.log(`📄 CSS inlined: ${filename}`);

        } catch (error) {
            this.log(`❌ CSS fallback failed for ${filename}: ${error.message}`);
            throw error;
        }
    }

    executePhaseActions(phaseName) {
        switch (phaseName) {
            case 'foundation':
                this.setupColorVariables();
                break;
            case 'navigation':
                this.enhanceNavigation();
                break;
            case 'animations':
                this.setupAnimationTriggers();
                break;
            case 'layout':
                this.finalizeLayout();
                break;
        }
    }

    setupColorVariables() {
        // Ensure CSS variables are available even if CSS fails
        const root = document.documentElement;
        root.style.setProperty('--netflix-red', '#e50914');
        root.style.setProperty('--netflix-black', '#141414');
        root.style.setProperty('--netflix-white', '#f2f2f2');

        this.log('🎨 Netflix color variables established');
    }

    enhanceNavigation() {
        // Add scroll detection for header
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const header = document.querySelector('.skinHeader');
            if (header) {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        this.log('🧭 Navigation enhancements active');
    }

    setupAnimationTriggers() {
        // Add intersection observer for card animations
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            }, { threshold: 0.1 });

            // Observe cards as they're added
            const observeCards = () => {
                document.querySelectorAll('.card, .cardBox').forEach(card => {
                    if (!card.classList.contains('observed')) {
                        observer.observe(card);
                        card.classList.add('observed');
                    }
                });
            };

            observeCards();
            // Re-run when DOM changes
            const mutationObserver = new MutationObserver(observeCards);
            mutationObserver.observe(document.body, { childList: true, subtree: true });
        }

        this.log('✨ Animation triggers established');
    }

    finalizeLayout() {
        // Final layout adjustments
        document.body.classList.add('nisflix-enhanced');
        this.log('📐 Layout finalization complete');
    }

    markAsLoaded() {
        // Mark as loaded for other scripts
        window.nisflixLoaded = true;
        document.body.classList.add('nisflix-ready');

        // Dispatch completion event
        document.dispatchEvent(new CustomEvent('nisflixReady', {
            detail: {
                phases: Array.from(this.loadedPhases),
                timestamp: Date.now()
            }
        }));
    }

    handleError(error) {
        // Error recovery strategies
        this.log('🔄 Attempting error recovery...');

        // At minimum, ensure basic theming
        this.setupColorVariables();
        document.body.classList.add('nisflix-fallback');
    }

    getPhaseNumber(phaseName) {
        const phaseMap = {
            'foundation': 1,
            'navigation': 2,
            'animations': 3,
            'layout': 4
        };
        return phaseMap[phaseName] || 1;
    }

    log(message) {
        if (this.config.enableDebug) {
            console.log(`[NISFLIX] ${message}`);
        }
    }

    // Static initialization method
    static init(customConfig = {}) {
        const loader = new NisflixInjectionLoader();
        loader.config = { ...loader.config, ...customConfig };
        loader.init();
        return loader;
    }
}

// Auto-initialize if in Jellyfin environment
if (typeof window !== 'undefined' && document.location.pathname.includes('/web')) {
    // Wait a bit to ensure other scripts are loaded
    setTimeout(() => {
        window.nisflixLoader = NisflixInjectionLoader.init();
    }, 500);
}

// Export for manual initialization
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NisflixInjectionLoader;
} else if (typeof window !== 'undefined') {
    window.NisflixInjectionLoader = NisflixInjectionLoader;
}

/*
 * Usage Examples:
 *
 * // Auto-initialization (default)
 * // Automatically loads when script is included
 *
 * // Manual initialization with custom config
 * NisflixInjectionLoader.init({
 *     phases: ['foundation', 'navigation'],
 *     enableSplash: false,
 *     enableDebug: false
 * });
 *
 * // Listen for completion
 * document.addEventListener('nisflixReady', (event) => {
 *     console.log('NISFLIX ready!', event.detail);
 * });
 */