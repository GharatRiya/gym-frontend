// =============================================================================
// ADVANCED ANIMATION SYSTEM - Following User's Pattern Implementation
// =============================================================================
// Implements animation patterns:
// - animation-name (base animations)
// - animation-name-hover (hover triggers)
// - animation-name-scroll (scroll-triggered animations using CSS animation-timeline)
// - animate-load animation-name-load (load animations)
// - animate-view animation-name-view (intersection observer animations)
// =============================================================================

class AnimationSystem {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.init();
    }

    init() {
        // Initialize on DOM content loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupAnimations());
        } else {
            this.setupAnimations();
        }
    }

    setupAnimations() {
        this.setupLoadAnimations();
        this.setupViewAnimations();
        this.setupScrollAnimations();
        this.setupHoverAnimations();
        this.setupStaggeredAnimations();
    }

    // Handle animate-load animation-name-load pattern
    setupLoadAnimations() {
        const loadElements = document.querySelectorAll('[class*="-load"].animate-load');
        
        // Trigger animations immediately on page load
        window.addEventListener('load', () => {
            loadElements.forEach((element, index) => {
                // Add staggered delay for multiple elements
                setTimeout(() => {
                    element.classList.add('visible');
                }, index * 150); // 150ms stagger
            });
        });

        // If page is already loaded
        if (document.readyState === 'complete') {
            loadElements.forEach((element, index) => {
                setTimeout(() => {
                    element.classList.add('visible');
                }, index * 150);
            });
        }
    }

    // Handle animate-view animation-name-view pattern
    setupViewAnimations() {
        const viewElements = document.querySelectorAll('[class*="-view"].animate-view');
        
        // Create intersection observer for view animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                } else {
                    // Remove visible class when element goes out of view (for re-triggering)
                    if (!entry.target.classList.contains('animate-once')) {
                        entry.target.classList.remove('visible');
                    }
                }
            });
        }, this.observerOptions);

        viewElements.forEach(element => {
            observer.observe(element);
        });
    }

    // Handle animation-name-scroll pattern (using CSS animation-timeline)
    setupScrollAnimations() {
        const scrollElements = document.querySelectorAll('[class*="-scroll"]');
        
        // Check for scroll animation support
        if (CSS.supports('animation-timeline', 'view()')) {
            // Modern browsers with animation-timeline support
            scrollElements.forEach(element => {
                element.style.animationTimeline = 'view()';
            });
        } else {
            // Fallback for browsers without animation-timeline support
            this.fallbackScrollAnimations(scrollElements);
        }
    }

    // Fallback scroll animations for unsupported browsers
    fallbackScrollAnimations(elements) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                } else {
                    entry.target.style.animationPlayState = 'paused';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px'
        });

        elements.forEach(element => {
            observer.observe(element);
            element.style.animationPlayState = 'paused';
        });
    }

    // Enhanced hover animations for animation-name-hover pattern
    setupHoverAnimations() {
        const hoverElements = document.querySelectorAll('[class*="-hover"]');
        
        hoverElements.forEach(element => {
            // Get the animation name from the class
            const classes = Array.from(element.classList);
            const hoverClass = classes.find(cls => cls.includes('-hover'));
            
            if (hoverClass) {
                // Add smooth transition for better hover experience
                element.style.transition = 'transform 0.3s ease';
                
                // Ensure animation triggers on hover
                element.addEventListener('mouseenter', () => {
                    element.style.animationPlayState = 'running';
                });
                
                element.addEventListener('mouseleave', () => {
                    // Reset animation for re-trigger
                    element.style.animation = 'none';
                    element.offsetHeight; // Force reflow
                    element.style.animation = null;
                });
            }
        });
    }

    // Staggered animations for child elements
    setupStaggeredAnimations() {
        const staggerContainers = document.querySelectorAll('.animate-stagger');
        
        staggerContainers.forEach(container => {
            const children = Array.from(container.children);
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        children.forEach((child, index) => {
                            setTimeout(() => {
                                child.classList.add('animate-visible');
                            }, index * 100); // 100ms stagger delay
                        });
                    }
                });
            }, this.observerOptions);
            
            observer.observe(container);
        });
    }

    // Utility methods for manual animation control
    
    // Trigger animation manually
    triggerAnimation(selector, animationName) {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            element.classList.add(animationName);
            
            // Remove animation class after completion for re-triggering
            element.addEventListener('animationend', () => {
                element.classList.remove(animationName);
            }, { once: true });
        });
    }

    // Add animation with custom duration and delay
    addAnimation(element, animationName, options = {}) {
        const {
            duration = '300ms',
            delay = '0ms',
            timing = 'ease-out',
            iteration = '1',
            fillMode = 'both'
        } = options;

        element.style.animationName = animationName;
        element.style.animationDuration = duration;
        element.style.animationDelay = delay;
        element.style.animationTimingFunction = timing;
        element.style.animationIterationCount = iteration;
        element.style.animationFillMode = fillMode;
    }

    // Pause all animations
    pauseAnimations() {
        const animatedElements = document.querySelectorAll('[class*="animate-"], [class*="-hover"], [class*="-scroll"], [class*="-load"], [class*="-view"]');
        animatedElements.forEach(element => {
            element.style.animationPlayState = 'paused';
        });
    }

    // Resume all animations
    resumeAnimations() {
        const animatedElements = document.querySelectorAll('[class*="animate-"], [class*="-hover"], [class*="-scroll"], [class*="-load"], [class*="-view"]');
        animatedElements.forEach(element => {
            element.style.animationPlayState = 'running';
        });
    }

    // Reset all animations
    resetAnimations() {
        const animatedElements = document.querySelectorAll('.visible');
        animatedElements.forEach(element => {
            element.classList.remove('visible');
        });
    }
}

// Initialize the animation system
const animationSystem = new AnimationSystem();

// Utility functions for manual animation triggering
window.animateElement = (selector, animationName) => {
    animationSystem.triggerAnimation(selector, animationName);
};

window.pauseAnimations = () => {
    animationSystem.pauseAnimations();
};

window.resumeAnimations = () => {
    animationSystem.resumeAnimations();
};

window.resetAnimations = () => {
    animationSystem.resetAnimations();
};

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationSystem;
}
