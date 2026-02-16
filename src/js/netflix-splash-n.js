/*
 * NISFLIX Splash Animation
 * Netflix-style loading animation with "N" letter formation
 *
 * Converted from React to Vanilla JS for Jellyfin integration
 * Based on FakeFlix splash animation
 */

class NetflixSplashN {
    constructor() {
        this.animationContainer = null;
        this.isAnimating = false;
        this.animationDuration = 4000; // 4 seconds total

        // Bind methods
        this.init = this.init.bind(this);
        this.createContainer = this.createContainer.bind(this);
        this.injectStyles = this.injectStyles.bind(this);
        this.startAnimation = this.startAnimation.bind(this);
        this.cleanup = this.cleanup.bind(this);
    }

    init() {
        if (this.isAnimating) return;

        console.log('🎬 NISFLIX Splash Animation initializing...');
        this.injectStyles();
        this.createContainer();
        this.startAnimation();
    }

    createContainer() {
        // Create main container
        this.animationContainer = document.createElement('div');
        this.animationContainer.id = 'nisflix-splash-container';
        this.animationContainer.className = 'netflix-splash-container';

        // Create the N letter structure
        this.animationContainer.innerHTML = `
            <div class="netflix-splash-content">
                <div class="netflix-letter-n">
                    <!-- N letter composed of individual elements -->
                    <div class="n-segment n-left-vertical"></div>
                    <div class="n-segment n-diagonal"></div>
                    <div class="n-segment n-right-vertical"></div>
                </div>
                <div class="netflix-loading-text">NISFLIX</div>
            </div>

            <!-- Decorative fur/texture elements -->
            <div class="fur-container">
                ${Array.from({length: 31}, (_, i) => `<div class="fur fur-${i + 1}"></div>`).join('')}
            </div>

            <!-- Lighting effects -->
            <div class="lamp-container">
                ${Array.from({length: 28}, (_, i) => `<div class="lamp lamp-${i + 1}"></div>`).join('')}
            </div>
        `;

        // Insert at the beginning of body
        document.body.insertBefore(this.animationContainer, document.body.firstChild);
    }

    injectStyles() {
        if (document.getElementById('nisflix-splash-styles')) return;

        const style = document.createElement('style');
        style.id = 'nisflix-splash-styles';
        style.textContent = `
            /* NISFLIX Splash Animation Styles */
            .netflix-splash-container {
                position: fixed;
                top: 0;
                left: 0;
                width: 100vw;
                height: 100vh;
                background: #141414;
                z-index: 999999;
                display: flex;
                justify-content: center;
                align-items: center;
                opacity: 1;
                transition: opacity 0.5s ease-out;
            }

            .netflix-splash-container.fade-out {
                opacity: 0;
                pointer-events: none;
            }

            .netflix-splash-content {
                position: relative;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
            }

            /* N Letter Structure */
            .netflix-letter-n {
                position: relative;
                width: 120px;
                height: 120px;
                margin-bottom: 30px;
            }

            .n-segment {
                position: absolute;
                background: #e50914;
                border-radius: 4px;
                opacity: 0;
                animation: segmentGlow 4s ease-in-out forwards;
            }

            .n-left-vertical {
                left: 0;
                top: 0;
                width: 20px;
                height: 120px;
                animation-delay: 0.5s;
            }

            .n-right-vertical {
                right: 0;
                top: 0;
                width: 20px;
                height: 120px;
                animation-delay: 1.5s;
            }

            .n-diagonal {
                left: 20px;
                top: 0;
                width: 80px;
                height: 20px;
                transform-origin: 0 0;
                transform: rotate(56.3deg);
                animation-delay: 1s;
            }

            /* Netflix Loading Text */
            .netflix-loading-text {
                font-family: 'Bebas Neue', sans-serif;
                font-size: 2.5rem;
                color: #e50914;
                letter-spacing: 0.3em;
                text-align: center;
                opacity: 0;
                animation: textFadeIn 4s ease-in-out forwards;
                animation-delay: 2s;
            }

            /* Decorative Elements */
            .fur-container, .lamp-container {
                position: absolute;
                width: 100%;
                height: 100%;
                pointer-events: none;
            }

            .fur, .lamp {
                position: absolute;
                opacity: 0;
                animation: sparkle 4s ease-in-out infinite;
            }

            /* Individual fur positions */
            .fur-1 { top: 10%; left: 15%; animation-delay: 0.1s; }
            .fur-2 { top: 20%; left: 85%; animation-delay: 0.3s; }
            .fur-3 { top: 30%; left: 10%; animation-delay: 0.5s; }
            .fur-4 { top: 40%; left: 90%; animation-delay: 0.7s; }
            .fur-5 { top: 50%; left: 5%; animation-delay: 0.9s; }
            .fur-6 { top: 60%; left: 95%; animation-delay: 1.1s; }
            .fur-7 { top: 70%; left: 12%; animation-delay: 1.3s; }
            .fur-8 { top: 80%; left: 88%; animation-delay: 1.5s; }
            .fur-9 { top: 15%; left: 50%; animation-delay: 0.2s; }
            .fur-10 { top: 25%; left: 75%; animation-delay: 0.4s; }
            .fur-11 { top: 35%; left: 25%; animation-delay: 0.6s; }
            .fur-12 { top: 45%; left: 80%; animation-delay: 0.8s; }
            .fur-13 { top: 55%; left: 20%; animation-delay: 1.0s; }
            .fur-14 { top: 65%; left: 70%; animation-delay: 1.2s; }
            .fur-15 { top: 75%; left: 30%; animation-delay: 1.4s; }
            .fur-16 { top: 85%; left: 60%; animation-delay: 1.6s; }
            .fur-17 { top: 5%; left: 40%; animation-delay: 0.15s; }
            .fur-18 { top: 95%; left: 45%; animation-delay: 1.65s; }
            .fur-19 { top: 18%; left: 65%; animation-delay: 0.35s; }
            .fur-20 { top: 72%; left: 55%; animation-delay: 1.35s; }
            .fur-21 { top: 42%; left: 35%; animation-delay: 0.75s; }
            .fur-22 { top: 58%; left: 85%; animation-delay: 1.05s; }
            .fur-23 { top: 28%; left: 15%; animation-delay: 0.55s; }
            .fur-24 { top: 68%; left: 75%; animation-delay: 1.25s; }
            .fur-25 { top: 38%; left: 65%; animation-delay: 0.65s; }
            .fur-26 { top: 78%; left: 25%; animation-delay: 1.45s; }
            .fur-27 { top: 48%; left: 55%; animation-delay: 0.85s; }
            .fur-28 { top: 88%; left: 35%; animation-delay: 1.55s; }
            .fur-29 { top: 8%; left: 75%; animation-delay: 0.25s; }
            .fur-30 { top: 98%; left: 15%; animation-delay: 1.75s; }
            .fur-31 { top: 50%; left: 50%; animation-delay: 0.95s; }

            /* Fur styling */
            .fur::before {
                content: '✨';
                color: rgba(229, 9, 20, 0.6);
                font-size: 12px;
                text-shadow: 0 0 10px rgba(229, 9, 20, 0.8);
            }

            /* Lamp positions */
            .lamp-1 { top: 12%; left: 18%; animation-delay: 0.2s; }
            .lamp-2 { top: 22%; left: 82%; animation-delay: 0.4s; }
            .lamp-3 { top: 32%; left: 13%; animation-delay: 0.6s; }
            .lamp-4 { top: 42%; left: 87%; animation-delay: 0.8s; }
            .lamp-5 { top: 52%; left: 8%; animation-delay: 1.0s; }
            .lamp-6 { top: 62%; left: 92%; animation-delay: 1.2s; }
            .lamp-7 { top: 72%; left: 15%; animation-delay: 1.4s; }
            .lamp-8 { top: 82%; left: 85%; animation-delay: 1.6s; }
            .lamp-9 { top: 17%; left: 53%; animation-delay: 0.3s; }
            .lamp-10 { top: 27%; left: 73%; animation-delay: 0.5s; }
            .lamp-11 { top: 37%; left: 23%; animation-delay: 0.7s; }
            .lamp-12 { top: 47%; left: 83%; animation-delay: 0.9s; }
            .lamp-13 { top: 57%; left: 18%; animation-delay: 1.1s; }
            .lamp-14 { top: 67%; left: 68%; animation-delay: 1.3s; }
            .lamp-15 { top: 77%; left: 33%; animation-delay: 1.5s; }
            .lamp-16 { top: 87%; left: 63%; animation-delay: 1.7s; }
            .lamp-17 { top: 7%; left: 43%; animation-delay: 0.25s; }
            .lamp-18 { top: 93%; left: 47%; animation-delay: 1.65s; }
            .lamp-19 { top: 21%; left: 67%; animation-delay: 0.45s; }
            .lamp-20 { top: 71%; left: 57%; animation-delay: 1.25s; }
            .lamp-21 { top: 41%; left: 37%; animation-delay: 0.85s; }
            .lamp-22 { top: 61%; left: 87%; animation-delay: 1.15s; }
            .lamp-23 { top: 31%; left: 17%; animation-delay: 0.65s; }
            .lamp-24 { top: 81%; left: 77%; animation-delay: 1.45s; }
            .lamp-25 { top: 51%; left: 67%; animation-delay: 1.05s; }
            .lamp-26 { top: 91%; left: 27%; animation-delay: 1.85s; }
            .lamp-27 { top: 11%; left: 77%; animation-delay: 0.35s; }
            .lamp-28 { top: 89%; left: 37%; animation-delay: 1.55s; }

            /* Lamp styling */
            .lamp::before {
                content: '💡';
                color: rgba(255, 255, 255, 0.4);
                font-size: 10px;
                text-shadow: 0 0 15px rgba(255, 255, 255, 0.6);
            }

            /* Animations */
            @keyframes segmentGlow {
                0% {
                    opacity: 0;
                    box-shadow: none;
                }
                50% {
                    opacity: 1;
                    box-shadow: 0 0 20px #e50914, 0 0 40px #e50914;
                }
                100% {
                    opacity: 1;
                    box-shadow: 0 0 10px #e50914;
                }
            }

            @keyframes textFadeIn {
                0% {
                    opacity: 0;
                    transform: translateY(20px);
                }
                100% {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            @keyframes sparkle {
                0%, 100% {
                    opacity: 0;
                    transform: scale(1);
                }
                50% {
                    opacity: 0.8;
                    transform: scale(1.2);
                }
            }

            /* Responsive adjustments */
            @media (max-width: 768px) {
                .netflix-letter-n {
                    width: 80px;
                    height: 80px;
                }

                .n-left-vertical, .n-right-vertical {
                    width: 15px;
                    height: 80px;
                }

                .n-diagonal {
                    width: 50px;
                    height: 15px;
                    left: 15px;
                }

                .netflix-loading-text {
                    font-size: 1.8rem;
                }
            }
        `;

        document.head.appendChild(style);
    }

    startAnimation() {
        this.isAnimating = true;

        // Schedule cleanup
        setTimeout(() => {
            this.fadeOut();
        }, this.animationDuration - 500); // Start fade 500ms before end

        setTimeout(() => {
            this.cleanup();
        }, this.animationDuration);
    }

    fadeOut() {
        if (this.animationContainer) {
            this.animationContainer.classList.add('fade-out');
        }
    }

    cleanup() {
        if (this.animationContainer && this.animationContainer.parentNode) {
            this.animationContainer.parentNode.removeChild(this.animationContainer);
        }

        const styles = document.getElementById('nisflix-splash-styles');
        if (styles && styles.parentNode) {
            styles.parentNode.removeChild(styles);
        }

        this.isAnimating = false;
        console.log('✅ NISFLIX Splash Animation completed');

        // Dispatch custom event for other scripts
        document.dispatchEvent(new CustomEvent('nisflixSplashComplete'));
    }

    // Public method to trigger animation
    static show() {
        const splash = new NetflixSplashN();
        splash.init();
        return splash;
    }
}

// Auto-export for different environments
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NetflixSplashN;
} else if (typeof window !== 'undefined') {
    window.NetflixSplashN = NetflixSplashN;
}

/*
 * Usage Examples:
 *
 * // Basic usage
 * NetflixSplashN.show();
 *
 * // With completion handler
 * document.addEventListener('nisflixSplashComplete', () => {
 *     console.log('Ready to show main UI');
 * });
 *
 * // Manual control
 * const splash = new NetflixSplashN();
 * splash.init();
 */