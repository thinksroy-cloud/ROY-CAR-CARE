// ============================================
// ROY CAR CARE - Premium Website JavaScript
// ============================================

// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 100,
    disable: 'mobile'
});

// ============================================
// PREMIUM LUXURY METALLIC SILVER STAR ENGINE
// ============================================

/**
 * Premium Star Class with enhanced physics and metallic effects
 * Creates realistic floating silver stars with parallax depth
 */
class Star {
    constructor(config, container, index) {
        this.config = config;
        this.container = container;
        this.depth = config.depth;
        this.index = index;
        this.element = null;
        
        // Initialize star properties
        this.init();
    }

    init() {
        // Depth configuration with parallax multipliers
        const depthConfig = {
            far: { 
                sizeMin: 1.5, sizeMax: 2.5, 
                opacityMin: 0.4, opacityMax: 0.6,
                gravity: 0.015, 
                parallax: 0.03,
                speed: 0.8,
                shimmerChance: 0.15
            },
            mid: { 
                sizeMin: 2.5, sizeMax: 3.5, 
                opacityMin: 0.65, opacityMax: 0.85,
                gravity: 0.025, 
                parallax: 0.08,
                speed: 1.0,
                shimmerChance: 0.25
            },
            near: { 
                sizeMin: 3.5, sizeMax: 5, 
                opacityMin: 0.85, opacityMax: 1,
                gravity: 0.035, 
                parallax: 0.12,
                speed: 1.2,
                shimmerChance: 0.35
            }
        };

        const config = depthConfig[this.depth];
        
        // Position - spread across the larger container area
        this.x = Math.random() * 200 - 100; // -100% to 100%
        this.y = Math.random() * 200 - 100; // -100% to 100%
        
        // Base position for parallax calculations
        this.baseX = this.x;
        this.baseY = this.y;
        
        // Velocity - slow, elegant floating
        this.vx = (Math.random() - 0.5) * 0.15 * config.speed;
        this.vy = config.gravity * (0.8 + Math.random() * 0.4) * config.speed;
        
        // Drift factor for natural movement
        this.driftPhase = Math.random() * Math.PI * 2;
        this.driftSpeed = 0.0003 + Math.random() * 0.0003;
        
        // Size and appearance
        this.size = config.sizeMin + Math.random() * (config.sizeMax - config.sizeMin);
        this.baseOpacity = config.opacityMin + Math.random() * (config.opacityMax - config.opacityMin);
        this.opacity = this.baseOpacity;
        
        // Parallax strength - depth-based
        this.parallaxStrength = config.parallax;
        
        // Movement bounds
        this.minY = -50;
        this.maxY = 150;
        this.minX = -50;
        this.maxX = 150;
        
        // Create DOM element with premium styling
        this.createElement(config);
        
        // Add random effects
        this.addEffects(config);
        
        this.container.appendChild(this.element);
    }

    createElement(config) {
        this.element = document.createElement('div');
        this.element.className = `star star-${this.depth} star-enter`;
        
        // Set initial position with GPU optimization
        this.element.style.cssText = `
            left: ${this.x}%;
            top: ${this.y}%;
            width: ${this.size}px;
            height: ${this.size}px;
            --star-opacity: ${this.baseOpacity};
            opacity: 0;
            transform: translate3d(0, 0, 0);
            will-change: transform, opacity;
        `;
        
        // Set animation delay for staggered entrance
        this.element.style.animationDelay = `${Math.random() * 0.8}s`;
    }

    addEffects(config) {
        // Add twinkling effect
        if (Math.random() < config.shimmerChance) {
            this.element.classList.add('star-twinkle');
            this.element.style.animationDelay = `${Math.random() * 4}s`;
            this.element.style.animationDuration = `${2.5 + Math.random() * 2}s`;
        }
        
        // Add shimmer effect for metallic look
        if (Math.random() < 0.2) {
            this.element.classList.add('star-shimmer');
            this.element.style.animationDelay = `${Math.random() * 3}s`;
        }
        
        // Occasional pulse for near stars
        if (this.depth === 'near' && Math.random() < 0.1) {
            this.element.classList.add('star-pulse');
            this.element.style.animationDelay = `${Math.random() * 2}s`;
        }
    }

    update(deltaTime, mouseX, mouseY, time, isMouseActive) {
        // Slow, elegant movement with physics
        
        // Apply drift - sinusoidal natural movement
        this.driftPhase += this.driftSpeed * deltaTime;
        const driftOffset = Math.sin(this.driftPhase) * 0.02;
        
        // Apply velocity
        this.vx += driftOffset * deltaTime;
        
        // Clamp horizontal velocity for smooth movement
        this.vx = Math.max(-0.3, Math.min(0.3, this.vx));
        
        // Apply slight vertical variation
        this.vy = this.config.gravity * (0.8 + Math.sin(time * 0.001 + this.index) * 0.2);
        
        // Update position
        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;
        
        // Wrap around edges for infinite field
        if (this.y > this.maxY) {
            this.y = this.minY;
            this.x = Math.random() * 200 - 100;
            this.baseX = this.x;
            this.vy = this.config.gravity;
        }
        if (this.x > this.maxX) {
            this.x = this.minX;
        }
        if (this.x < this.minX) {
            this.x = this.maxX;
        }
        
        // Calculate parallax offset based on mouse position
        let parallaxX = 0;
        let parallaxY = 0;
        
        if (isMouseActive) {
            // Depth-aware parallax - closer stars move more
            const parallaxMultiplier = this.parallaxStrength * 15;
            parallaxX = (mouseX - 0.5) * parallaxMultiplier;
            parallaxY = (mouseY - 0.5) * parallaxMultiplier;
        }
        
        // Apply parallax to base position for smooth interpolation
        this.baseX += (this.x - this.baseX) * 0.1;
        this.baseY += (this.y - this.baseY) * 0.1;
        
        // Calculate display position with parallax
        const displayX = this.baseX + parallaxX;
        const displayY = this.baseY + parallaxY;
        
        // Edge fade effect - stars fade at edges of viewport
        const edgePadding = 20;
        const edgeFadeX = Math.min(
            Math.min(displayX + edgePadding, 100 - displayX + edgePadding) / edgePadding,
            1
        );
        const edgeFadeY = Math.min(
            Math.min(displayY + edgePadding, 100 - displayY + edgePadding) / edgePadding,
            1
        );
        const edgeFade = Math.min(edgeFadeX, edgeFadeY);
        
        // Apply edge fade to opacity
        this.opacity = this.baseOpacity * Math.pow(edgeFade, 0.5);
        
        // Update DOM with GPU acceleration
        this.element.style.transform = `translate3d(${displayX}%, ${displayY}%, 0)`;
        this.element.style.opacity = Math.max(0.1, this.opacity);
        
        // Update CSS variable for animations
        this.element.style.setProperty('--star-opacity', this.opacity);
    }

    destroy() {
        if (this.element && this.element.parentNode) {
            this.element.style.transition = 'opacity 0.5s ease';
            this.element.style.opacity = '0';
            setTimeout(() => {
                this.element.parentNode.removeChild(this.element);
            }, 500);
        }
    }
}

/**
 * Premium Starfield Engine with mouse interaction
 * Manages all stars and provides parallax effects
 */
class StarfieldEngine {
    constructor() {
        this.container = document.getElementById('star-layers');
        this.stars = [];
        this.mouseX = 0.5;
        this.mouseY = 0.5;
        this.targetMouseX = 0.5;
        this.targetMouseY = 0.5;
        this.time = 0;
        this.lastFrameTime = 0;
        this.isRunning = false;
        this.isMouseActive = false;
        this.mouseIdleTimer = null;
        this.mouseIdleTimeout = 2000; // 2 seconds before mouse considered idle
        
        // Configuration - optimized star count for premium white background
        this.config = {
            far: { count: 180, depth: 'far' },
            mid: { count: 120, depth: 'mid' },
            near: { count: 60, depth: 'near' }
        };
        
        // Performance settings
        this.maxDeltaTime = 3; // Cap delta time to prevent jumps
        this.updateInterval = 1000 / 60; // Target 60fps
    }

    init() {
        if (!this.container) {
            console.warn('Star layers container not found');
            return;
        }
        
        console.log('✨ Initializing Premium Starfield Engine...');
        
        // Create stars for each layer
        let starIndex = 0;
        Object.entries(this.config).forEach(([layerName, config]) => {
            for (let i = 0; i < config.count; i++) {
                const star = new Star(config, this.container, starIndex++);
                this.stars.push(star);
            }
        });
        
        // Sort stars by depth for proper layering (far first, near last)
        this.stars.sort((a, b) => {
            const depthOrder = { far: 0, mid: 1, near: 2 };
            return depthOrder[a.depth] - depthOrder[b.depth];
        });
        
        // Re-append in sorted order
        this.stars.forEach(star => {
            star.element.remove();
            this.container.appendChild(star.element);
        });
        
        // Setup mouse tracking with smooth interpolation
        this.setupMouseTracking();
        
        // Start animation loop
        this.isRunning = true;
        this.lastFrameTime = performance.now();
        this.animate(this.lastFrameTime);
        
        console.log(`🎬 Premium Starfield initialized with ${this.stars.length} metallic silver stars`);
        console.log(`📱 Mouse parallax: ${this.isMouseActive ? 'Active' : 'Inactive (move mouse to activate)'}`);
    }

    setupMouseTracking() {
        // Track mouse movement
        const handleMouseMove = (e) => {
            // Normalize mouse position (0-1)
            this.targetMouseX = e.clientX / window.innerWidth;
            this.targetMouseY = e.clientY / window.innerHeight;
            
            // Mark mouse as active
            this.isMouseActive = true;
            
            // Reset idle timer
            clearTimeout(this.mouseIdleTimer);
            this.mouseIdleTimer = setTimeout(() => {
                this.isMouseActive = false;
            }, this.mouseIdleTimeout);
            
            // Add visual feedback class
            document.body.classList.add('mouse-interactive');
        };
        
        // Track touch for mobile
        const handleTouchMove = (e) => {
            if (e.touches.length > 0) {
                this.targetMouseX = e.touches[0].clientX / window.innerWidth;
                this.targetMouseY = e.touches[0].clientY / window.innerHeight;
                this.isMouseActive = true;
            }
        };
        
        document.addEventListener('mousemove', handleMouseMove, { passive: true });
        document.addEventListener('touchmove', handleTouchMove, { passive: true });
        
        // Handle mouse leaving window
        const handleMouseLeave = () => {
            this.targetMouseX = 0.5;
            this.targetMouseY = 0.5;
            this.isMouseActive = false;
            document.body.classList.remove('mouse-interactive');
        };
        
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', () => {
            // Don't immediately activate - wait for movement
        });
    }

    animate(currentTime) {
        if (!this.isRunning) return;
        
        // Calculate delta time
        const deltaTime = Math.min((currentTime - this.lastFrameTime) / 16.67, this.maxDeltaTime);
        this.lastFrameTime = currentTime;
        this.time = currentTime;
        
        // Smooth mouse interpolation for premium feel
        const lerpFactor = 0.08;
        this.mouseX += (this.targetMouseX - this.mouseX) * lerpFactor;
        this.mouseY += (this.targetMouseY - this.mouseY) * lerpFactor;
        
        // Update all stars
        for (let i = 0; i < this.stars.length; i++) {
            const star = this.stars[i];
            star.update(deltaTime, this.mouseX, this.mouseY, this.time, this.isMouseActive);
        }
        
        // Continue animation loop with next frame
        requestAnimationFrame((t) => this.animate(t));
    }

    // Public method to trigger shooting star
    createShootingStar() {
        // Random chance to create shooting star
        if (Math.random() > 0.95) {
            const nearStars = this.stars.filter(s => s.depth === 'near');
            if (nearStars.length > 0) {
                const star = nearStars[Math.floor(Math.random() * nearStars.length)];
                star.element.classList.remove('star-enter', 'star-twinkle', 'star-shimmer');
                star.element.classList.add('star-shooting');
                
                // Reset after animation
                setTimeout(() => {
                    star.element.classList.remove('star-shooting');
                    star.element.classList.add('star-enter');
                }, 1000);
            }
        }
    }

    // Pause animation when tab is hidden
    pause() {
        this.wasRunning = this.isRunning;
        this.isRunning = false;
    }

    // Resume animation when tab is visible
    resume() {
        if (this.wasRunning) {
            this.isRunning = true;
            this.lastFrameTime = performance.now();
            this.animate(this.lastFrameTime);
        }
    }

    destroy() {
        this.isRunning = false;
        this.stars.forEach(star => star.destroy());
        this.stars = [];
    }
}

// ============================================
// PREMIUM GALLERY SLIDER - Full Size No Cropping
// ============================================

// Gallery slider data
const sliderImages = [
    { src: 'WhatsApp Image 2026-01-28 at 21.55.39 (1).jpeg', alt: 'Premium Car Detailing - ROY CAR CARE', title: 'Showroom Finish', desc: 'Mirror-like shine & perfection', badge: '✨ Premium Detailing' },
    { src: 'WhatsApp Image 2026-01-29 at 03.09.12 2.jpeg', alt: 'Engine Oil Service - ROY CAR CARE', title: 'Genuine Service', desc: 'Quality oils & filters', badge: '🛢️ Oil Change' },
    { src: 'WhatsApp Image 2026-01-29 at 03.09.03.jpeg', alt: 'Engine Repair - ROY CAR CARE', title: 'Precision Repair', desc: 'Expert mechanics', badge: '⚙️ Engine Care' },
    { src: 'WhatsApp Image 2026-01-29 at 03.34.39.jpeg', alt: 'Car Washing - ROY CAR CARE', title: 'Deep Cleaning', desc: 'Foam wash & polish', badge: '🫧 Premium Wash' },
    { src: 'WhatsApp Image 2026-01-28 at 21.55.40.jpeg', alt: 'Interior Detailing - ROY CAR CARE', title: 'Complete Care', desc: 'Inside & out excellence', badge: '💎 Interior Detail' },
    { src: 'WhatsApp Image 2026-01-28 at 21.55.39.jpeg', alt: 'Workshop Facility - ROY CAR CARE', title: 'Premium Workshop', desc: 'State-of-the-art center', badge: '🏢 Our Facility' },
    { src: 'WhatsApp Image 2026-01-29 at 03.09.12.jpeg', alt: 'Car Service - ROY CAR CARE', title: 'Complete Maintenance', desc: 'All brands covered', badge: '🔧 Full Service' },
    { src: 'WhatsApp Image 2026-01-29 at 03.09.02.jpeg', alt: 'Mechanical Repair - ROY CAR CARE', title: 'Quality Work', desc: 'Genuine parts used', badge: '🔩 Expert Repairs' },
    { src: 'WhatsApp Image 2026-01-29 at 02.58.50.jpeg', alt: 'Car Maintenance - ROY CAR CARE', title: 'Regular Care', desc: 'Keeps your car healthy', badge: '📋 Routine Service' },
    { src: 'WhatsApp Image 2026-01-29 at 02.21.24.jpeg', alt: 'Bike Service - ROY CAR CARE', title: 'Two-Wheeler Expert', desc: 'Smooth rides guaranteed', badge: '🏍️ Bike Care' },
    { src: 'WhatsApp Image 2026-01-28 at 21.12.37.jpeg', alt: 'Car Repair - ROY CAR CARE', title: 'Expert Technicians', desc: 'Certified mechanics', badge: '🔧 Professional Service' },
    { src: 'car pic.jpeg', alt: 'Premium Car Care - ROY CAR CARE', title: 'Premium Treatment', desc: 'Your car deserves best', badge: '🚗 Quality Care' }
];

let currentSliderIndex = 0;
let sliderAutoPlay;
let isSliderAnimating = false;

// Initialize premium slider
function initPremiumSlider() {
    const track = document.getElementById('premium-slider-track');
    const prevBtn = document.getElementById('gallery-nav-left');
    const nextBtn = document.getElementById('gallery-nav-right');
    const dotsContainer = document.getElementById('slider-dots');
    const progressBar = document.getElementById('slider-progress-bar');
    const currentEl = document.getElementById('slider-current');
    const totalEl = document.getElementById('slider-total');
    
    if (!track || sliderImages.length === 0) {
        console.warn('Premium slider elements not found');
        return;
    }
    
    // Set total slides
    totalEl.textContent = sliderImages.length;
    
    // Create dots
    sliderImages.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'slider-dot' + (index === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        dot.addEventListener('click', () => goToSliderSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    const dots = dotsContainer.querySelectorAll('.slider-dot');
    
    // Update slider position
    function updateSlider() {
        const offset = -currentSliderIndex * 100;
        track.style.transform = `translateX(${offset}%)`;
        
        // Update counter
        currentEl.textContent = currentSliderIndex + 1;
        
        // Update progress bar
        const progress = ((currentSliderIndex + 1) / sliderImages.length) * 100;
        progressBar.style.width = `${progress}%`;
        
        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSliderIndex);
        });
    }
    
    // Go to specific slide
    function goToSliderSlide(index) {
        if (isSliderAnimating || index === currentSliderIndex) return;
        isSliderAnimating = true;
        currentSliderIndex = index;
        updateSlider();
        resetSliderAutoPlay();
        setTimeout(() => { isSliderAnimating = false; }, 600);
    }
    
    // Next slide
    function nextSliderSlide() {
        currentSliderIndex = (currentSliderIndex + 1) % sliderImages.length;
        updateSlider();
    }
    
    // Previous slide
    function prevSliderSlide() {
        currentSliderIndex = (currentSliderIndex - 1 + sliderImages.length) % sliderImages.length;
        updateSlider();
    }
    
    // Auto play
    function startSliderAutoPlay() {
        sliderAutoPlay = setInterval(nextSliderSlide, 5000);
    }
    
    function stopSliderAutoPlay() {
        clearInterval(sliderAutoPlay);
    }
    
    function resetSliderAutoPlay() {
        stopSliderAutoPlay();
        startSliderAutoPlay();
    }
    
    // Button event listeners
    prevBtn.addEventListener('click', () => {
        prevSliderSlide();
        resetSliderAutoPlay();
    });
    
    nextBtn.addEventListener('click', () => {
        nextSliderSlide();
        resetSliderAutoPlay();
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!document.getElementById('gallery')) return;
        if (e.key === 'ArrowLeft') {
            prevSliderSlide();
            resetSliderAutoPlay();
        } else if (e.key === 'ArrowRight') {
            nextSliderSlide();
            resetSliderAutoPlay();
        }
    });
    
    // Touch/swipe support
    let sliderTouchStartX = 0;
    let sliderTouchEndX = 0;
    
    const sliderContainer = document.getElementById('premium-slider');
    if (sliderContainer) {
        sliderContainer.addEventListener('touchstart', (e) => {
            sliderTouchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        sliderContainer.addEventListener('touchend', (e) => {
            sliderTouchEndX = e.changedTouches[0].screenX;
            handleSliderSwipe();
        }, { passive: true });
    }
    
    function handleSliderSwipe() {
        const swipeThreshold = 50;
        const diff = sliderTouchStartX - sliderTouchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSliderSlide();
            } else {
                prevSliderSlide();
            }
            resetSliderAutoPlay();
        }
    }
    
    // Mouse wheel navigation
    if (sliderContainer) {
        sliderContainer.addEventListener('wheel', (e) => {
            e.preventDefault();
            if (e.deltaY > 0) {
                nextSliderSlide();
            } else {
                prevSliderSlide();
            }
        }, { passive: false });
    }
    
    // NO auto-play - Manual mode only
    
    // Initialize first slide
    updateSlider();
    
    // Auto-play DISABLED - Manual mode only
    console.log('✅ Premium Gallery Slider initialized (Manual Mode)');
    
    // Expose functions globally for lightbox
    window.openGalleryLightbox = function(index) {
        openGalleryLightbox(index);
    };
}

// Initialize slider when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        initPremiumSlider();
    }, 200);
});

/* ============================================
   PREMIUM GALLERY LIGHTBOX - True Fullscreen No Cropping
   ============================================ */

// Gallery data - all images in the premium gallery
const galleryImages = [
    { src: 'WhatsApp Image 2026-01-28 at 21.55.39 (1).jpeg', alt: 'Premium Car Detailing - ROY CAR CARE' },
    { src: 'WhatsApp Image 2026-01-29 at 03.09.12 2.jpeg', alt: 'Engine Oil Service - ROY CAR CARE' },
    { src: 'WhatsApp Image 2026-01-29 at 03.09.03.jpeg', alt: 'Engine Repair - ROY CAR CARE' },
    { src: 'WhatsApp Image 2026-01-29 at 03.34.39.jpeg', alt: 'Car Washing - ROY CAR CARE' },
    { src: 'WhatsApp Image 2026-01-28 at 21.55.40.jpeg', alt: 'Interior Detailing - ROY CAR CARE' },
    { src: 'WhatsApp Image 2026-01-28 at 21.55.39.jpeg', alt: 'Workshop Facility - ROY CAR CARE' },
    { src: 'WhatsApp Image 2026-01-29 at 03.09.12.jpeg', alt: 'Car Service - ROY CAR CARE' },
    { src: 'WhatsApp Image 2026-01-29 at 03.09.02.jpeg', alt: 'Mechanical Repair - ROY CAR CARE' },
    { src: 'WhatsApp Image 2026-01-29 at 02.58.50.jpeg', alt: 'Car Maintenance - ROY CAR CARE' },
    { src: 'WhatsApp Image 2026-01-29 at 02.21.24.jpeg', alt: 'Bike Service - ROY CAR CARE' },
    { src: 'WhatsApp Image 2026-01-28 at 21.12.37.jpeg', alt: 'Car Repair - ROY CAR CARE' },
    { src: 'car pic.jpeg', alt: 'Premium Car Care - ROY CAR CARE' }
];

let currentGalleryIndex = 0;
let isLightboxOpen = false;

// Open gallery lightbox
function openGalleryLightbox(index) {
    const lightbox = document.getElementById('gallery-lightbox');
    const imgEl = document.getElementById('lightbox-gallery-img');
    
    if (!lightbox || !imgEl) return;
    
    currentGalleryIndex = index;
    const image = galleryImages[index];
    
    // Update image source
    imgEl.src = image.src;
    imgEl.alt = image.alt;
    
    // Show lightbox
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    isLightboxOpen = true;
    
    // Try to enter fullscreen mode
    try {
        if (lightbox.requestFullscreen) {
            lightbox.requestFullscreen();
        } else if (lightbox.webkitRequestFullscreen) {
            lightbox.webkitRequestFullscreen();
        } else if (lightbox.mozRequestFullScreen) {
            lightbox.mozRequestFullScreen();
        } else if (lightbox.msRequestFullscreen) {
            lightbox.msRequestFullscreen();
        }
    } catch (e) {
        // Fullscreen not supported or denied, continue with overlay
        console.log('Fullscreen mode not available');
    }
    
    console.log(`🖼️ Gallery lightbox opened: Image ${index + 1} of ${galleryImages.length}`);
}

// Close gallery lightbox
function closeGalleryLightbox(event) {
    // Prevent closing if clicking the close button itself
    if (event && event.target && event.target.closest('.lightbox-close')) {
        event.stopPropagation();
    }
    
    const lightbox = document.getElementById('gallery-lightbox');
    if (!lightbox) return;
    
    // Exit fullscreen if active
    try {
        if (document.exitFullscreen && document.fullscreenElement) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen && document.webkitFullscreenElement) {
            document.webkitExitFullscreen();
        } else if (document.mozCancelFullScreen && document.mozFullScreenElement) {
            document.mozCancelFullScreen();
        } else if (document.msExitFullscreen && document.msFullscreenElement) {
            document.msExitFullscreen();
        }
    } catch (e) {
        // Ignore exit fullscreen errors
    }
    
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    isLightboxOpen = false;
    
    // Clear image source after animation
    setTimeout(() => {
        const imgEl = document.getElementById('lightbox-gallery-img');
        if (imgEl) imgEl.src = '';
    }, 300);
}

// Handle click on lightbox - close when clicking outside image
function handleLightboxClick(event) {
    const lightbox = document.getElementById('gallery-lightbox');
    const imageContainer = document.querySelector('.lightbox-image-container');
    
    // Don't close if clicking on the close button
    if (event.target.closest('.lightbox-close')) {
        return;
    }
    
    // Close if clicking outside the image (on the container or lightbox)
    if (event.target === lightbox || event.target === imageContainer) {
        closeGalleryLightbox(event);
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!isLightboxOpen) return;
    
    if (e.key === 'Escape' || e.key === 'Esc') {
        closeGalleryLightbox(e);
    }
});

// Handle fullscreen change events
document.addEventListener('fullscreenchange', () => {
    const lightbox = document.getElementById('gallery-lightbox');
    if (lightbox && !document.fullscreenElement && isLightboxOpen) {
        // User exited fullscreen via ESC or other means
        closeGalleryLightbox();
    }
});

document.addEventListener('webkitfullscreenchange', () => {
    const lightbox = document.getElementById('gallery-lightbox');
    if (lightbox && !document.webkitFullscreenElement && isLightboxOpen) {
        closeGalleryLightbox();
    }
});

document.addEventListener('mozfullscreenchange', () => {
    const lightbox = document.getElementById('gallery-lightbox');
    if (lightbox && !document.mozFullScreenElement && isLightboxOpen) {
        closeGalleryLightbox();
    }
});

document.addEventListener('MSFullscreenChange', () => {
    const lightbox = document.getElementById('gallery-lightbox');
    if (lightbox && !document.msFullscreenElement && isLightboxOpen) {
        closeGalleryLightbox();
    }
});

// Initialize gallery lightbox when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Premium Gallery Lightbox initialized');
});

// ============================================
// CAMERA DRIFT EFFECT
// ============================================

class CameraDrift {
    constructor() {
        this.container = document.getElementById('camera-drift-layer');
        this.mouseX = 0.5;
        this.mouseY = 0.5;
        this.targetX = 0;
        this.targetY = 0;
        this.currentX = 0;
        this.currentY = 0;
        this.time = 0;
        this.isRunning = false;
    }

    init() {
        if (!this.container) return;
        
        // Track mouse for parallax camera movement
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX / window.innerWidth;
            this.mouseY = e.clientY / window.innerHeight;
        }, { passive: true });
        
        this.isRunning = true;
        this.animate(0);
    }

    animate(currentTime) {
        if (!this.isRunning) return;
        
        this.time = currentTime;
        
        // Subtle camera drift based on time
        const driftX = Math.sin(this.time * 0.0003) * 5;
        const driftY = Math.cos(this.time * 0.0004) * 3;
        
        // Mouse parallax influence (subtle)
        const parallaxX = (this.mouseX - 0.5) * 3;
        const parallaxY = (this.mouseY - 0.5) * 2;
        
        // Smooth interpolation
        this.targetX = driftX + parallaxX;
        this.targetY = driftY + parallaxY;
        
        this.currentX += (this.targetX - this.currentX) * 0.02;
        this.currentY += (this.targetY - this.currentY) * 0.02;
        
        // Apply transform with subtle zoom based on mouse
        const zoom = 1 + (0.5 - this.mouseY) * 0.02;
        
        this.container.style.transform = `
            translate3d(${this.currentX}px, ${this.currentY}px, 0)
            scale(${zoom})
        `;
        
        requestAnimationFrame((t) => this.animate(t));
    }
}

// ============================================
// INITIALIZE PREMIUM EFFECTS
// ============================================

let starfieldEngine;
let cameraDrift;

function initPremiumEffects() {
    // Initialize starfield
    starfieldEngine = new StarfieldEngine();
    starfieldEngine.init();
    
    // Initialize camera drift
    cameraDrift = new CameraDrift();
    cameraDrift.init();
    
    console.log('🎬 Premium effects initialized');
}

// ============================================
// HERO PDF IMAGE HANDLING
// ============================================

function initHeroImage() {
    const heroImage = document.getElementById('hero-image');
    
    if (heroImage) {
        // Check if image loads successfully
        heroImage.onload = function() {
            console.log('✅ Hero image loaded successfully');
            heroImage.classList.add('loaded');
        };
        
        heroImage.onerror = function() {
            console.log('⚠️ Hero image failed to load, using PDF embed');
            heroImage.classList.add('error');
        };
    }
}

// Run after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize hero image handling
    initHeroImage();
});

// Handle visibility change for performance
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Reduce animation intensity when tab is hidden
        if (starfieldEngine) {
            starfieldEngine.stars.forEach(star => {
                star.vy *= 0.5;
            });
        }
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    // Recalculate positions if needed
    if (starfieldEngine) {
        // Stars will naturally wrap on next frame
    }
});

// ============================================
// LUXURY BUTTON RIPPLE EFFECT - All Premium Buttons
// ============================================

document.querySelectorAll('.btn-primary, .btn-nav').forEach(button => {
    button.addEventListener('click', function(e) {
        // Get click position
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Create ripple element
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.width = '50px';
        ripple.style.height = '50px';
        
        // Add ripple to button
        this.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Service Data
const servicesData = [
    {
        id: 1,
        title: "Car & Bike Servicing & Maintenance",
        shortDesc: "Complete servicing with engine oil change, filter replacement, and tune-up",
        fullDesc: "Our comprehensive servicing ensures your vehicle performs at its best. We use premium oils and genuine filters to extend engine life and improve mileage.",
        icon: "fas fa-tools",
        image: "WhatsApp Image 2026-01-29 at 03.09.12.jpeg",
        time: "45 minutes",
        benefits: "Improves engine life, Better mileage, Prevents breakdowns",
        includes: [
            "Engine oil change",
            "Oil, air & fuel filter change",
            "General servicing & tune-up",
            "Fluid level check",
            "Battery health check"
        ],
        category: ["car", "bike"]
    },
    {
        id: 2,
        title: "Engine Diagnostics & Performance",
        shortDesc: "Computer diagnostics, transmission service, and exhaust system repair",
        fullDesc: "State-of-the-art computer diagnostics to detect hidden issues early. Our advanced scanning equipment reads your vehicle's ECU for accurate troubleshooting.",
        icon: "fas fa-microchip",
        image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80",
        time: "30 minutes",
        benefits: "Detects hidden problems, Improves engine efficiency, Saves expensive repairs",
        includes: [
            "Computer diagnostics scanning",
            "Error code reading & clearing",
            "Transmission service",
            "Exhaust system repair",
            "ECU performance optimization"
        ],
        category: ["car", "bike", "repair"]
    },
    {
        id: 3,
        title: "Mechanical Repairs",
        shortDesc: "Brake repair, suspension, clutch, gearbox, and engine overhaul",
        fullDesc: "Expert mechanical repairs for all vehicle systems. Our certified technicians handle everything from minor adjustments to complete engine overhauls.",
        icon: "fas fa-wrench",
        image: "WhatsApp Image 2026-01-29 at 03.09.03.jpeg",
        time: "2 hours",
        benefits: "Ensures driving safety, Smooth handling, Extends vehicle lifespan",
        includes: [
            "Brake repair & replacement",
            "Suspension & steering repair",
            "Clutch plate change",
            "Gearbox repair",
            "Engine overhaul"
        ],
        category: ["car", "bike", "repair"]
    },
    {
        id: 4,
        title: "Electrical & Electronics",
        shortDesc: "Wiring repair, headlight restoration, battery and starter motor service",
        fullDesc: "Complete electrical system diagnostics and repair. From battery replacements to complex wiring issues, we ensure your electrical systems work flawlessly.",
        icon: "fas fa-bolt",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQiCq0Ju0ULaVRmWmZxwd9BTLvYjc4IiNMGg&s",
        time: "30 minutes",
        benefits: "Reliable starting, Bright lighting, Prevents electrical failures",
        includes: [
            "Wiring repair & replacement",
            "Headlight & tail light restoration",
            "Battery & starter motor service",
            "Alternator repair",
            "Fuse box maintenance"
        ],
        category: ["car", "bike", "repair"]
    },
    {
        id: 5,
        title: "AC & Cooling System Service",
        shortDesc: "Air conditioning repair, gas filling, and cooling system maintenance",
        fullDesc: "Stay cool with our comprehensive AC services. We handle gas refilling, leak detection, and complete cooling system maintenance for optimal performance.",
        icon: "fas fa-snowflake",
        image: "https://okcarhub.com/wp-content/uploads/2023/05/car-ac-repair-services.webp",
        time: "1 hour",
        benefits: "Strong cooling, Comfortable driving, Prevents overheating",
        includes: [
            "Air conditioning repair",
            "AC gas filling & leak detection",
            "Cooling system check",
            "Radiator service",
            "Thermostat replacement"
        ],
        category: ["car", "bike"]
    },
    {
        id: 6,
        title: "Tyres & Wheels Services",
        shortDesc: "Tyre change, wheel alignment, balancing, and nitrogen air filling",
        fullDesc: "Complete wheel care services including precision alignment and balancing. We use nitrogen air for better tyre longevity and fuel efficiency.",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="luxury-wheel-icon"><defs><linearGradient id="wheelGradBW" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#ffffff"/><stop offset="50%" style="stop-color:#d0d0d0"/><stop offset="100%" style="stop-color:#a0a0a0"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="#1a1a1a" stroke="#ffffff" stroke-width="2"/><circle cx="50" cy="50" r="44" fill="none" stroke="#3a3a3a" stroke-width="4" stroke-dasharray="8 2"/><circle cx="50" cy="50" r="40" fill="#2a2a2a"/><circle cx="50" cy="50" r="35" fill="url(#wheelGradBW)" stroke="#888888" stroke-width="1"/><circle cx="50" cy="50" r="28" fill="none" stroke="#555555" stroke-width="0.5"/><g stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"><line x1="50" y1="22" x2="50" y2="35"/><line x1="50" y1="65" x2="50" y2="78"/><line x1="22" y1="50" x2="35" y2="50"/><line x1="65" y1="50" x2="78" y2="50"/><line x1="30.2" y1="30.2" x2="38.5" y2="38.5"/><line x1="61.5" y1="61.5" x2="69.8" y2="69.8"/><line x1="69.8" y1="30.2" x2="61.5" y2="38.5"/><line x1="38.5" y1="61.5" x2="30.2" y2="69.8"/></g><circle cx="50" cy="50" r="12" fill="#ffffff" stroke="#cccccc" stroke-width="1"/><circle cx="50" cy="50" r="8" fill="#1a1a1a"/><circle cx="50" cy="50" r="4" fill="#ffffff"/></svg>`,
        image: "https://wheelcare.in/wp-content/uploads/2022/01/Wheel-Installation.jpg",
        time: "20 minutes",
        benefits: "Smooth driving, Better mileage, Improved road grip & safety",
        includes: [
            "Tyre change & fitting",
            "Wheel alignment & balancing",
            "Nitrogen air filling",
            "Tyre rotation",
            "Puncture repair"
        ],
        category: ["car", "bike"]
    },
    {
        id: 7,
        title: "Washing & Cleaning Services",
        shortDesc: "Foam wash, wax & polish, interior cleaning, and engine bay cleaning",
        fullDesc: "Professional cleaning services that restore your vehicle's shine. From exterior foam wash to deep interior cleaning, we make your car look brand new.",
        icon: "fas fa-spray-can",
        image: "WhatsApp Image 2026-02-03 at 02.12.24.jpeg",
        time: "30 minutes",
        benefits: "Showroom-like shine, Removes dust & bacteria, Protects paint",
        includes: [
            "Premium foam wash",
            "Wax & polish treatment",
            "Vacuuming & interior cleaning",
            "Full interior deep cleaning",
            "Engine bay cleaning"
        ],
        category: ["car", "bike", "detailing"]
    },
    {
        id: 8,
        title: "Premium Detailing Services",
        shortDesc: "Complete detailing with glass treatment, leather care, and ceramic coating",
        fullDesc: "Luxury detailing services that transform your vehicle. Our premium packages include glass treatment, leather conditioning, and deep exterior cleaning.",
        icon: "fas fa-gem",
        image: "WhatsApp Image 2026-01-28 at 21.55.40.jpeg",
        time: "2 hours",
        benefits: "Luxury showroom finish, Protects surfaces, Increases resale value",
        includes: [
            "Premium car & bike detailing",
            "Glass treatment & polishing",
            "Leather treatment & conditioning",
            "Interior & exterior deep cleaning",
            "Paint correction"
        ],
        category: ["car", "bike", "detailing"]
    },
    {
        id: 9,
        title: "Body Shop & Painting",
        shortDesc: "Dent repair, custom painting, anti-rust treatment, and silencer coating",
        fullDesc: "Expert bodywork and painting services. From minor dent removal to complete custom paint jobs, we restore your vehicle's appearance perfectly.",
        icon: "fas fa-paint-roller",
        image: "https://autobodysimpsonville.com/images/stock1.jpg",
        time: "1 day",
        benefits: "Restores new look, Protects from rust, Custom stylish appearance",
        includes: [
            "Dent removal & repair",
            "Complete paint jobs",
            "Custom color painting",
            "Anti-rust treatment",
            "Silencer coating"
        ],
        category: ["car", "bike", "repair"]
    },
    {
        id: 10,
        title: "Coatings & Protection",
        shortDesc: "Graphene/ceramic coating, PPF, Teflon coating, and sound damping",
        fullDesc: "Advanced protection solutions for your vehicle. Our premium coatings provide long-lasting shine and protection against scratches, UV rays, and environmental damage.",
        icon: "fas fa-shield-alt",
        image: "https://lirp.cdn-website.com/9e0ead91/dms3rep/multi/opt/pit-stop-2-september-2024-640w.png",
        time: "3 hours",
        benefits: "Long-lasting shine, Scratch & UV protection, Noise reduction",
        includes: [
            "Graphene coating application",
            "Ceramic coating",
            "Teflon & wax coatings",
            "Paint Protection Film (PPF)",
            "Sound damping installation"
        ],
        category: ["car", "bike", "detailing"]
    }
];

// DOM Elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const servicesGrid = document.getElementById('services-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('service-modal');
const modalClose = document.getElementById('modal-close');
const bookingForm = document.getElementById('booking-form');

// Create Particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Navbar Scroll Effect
function handleScroll() {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update active nav link
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// Mobile Menu Toggle
function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Close mobile menu
function closeMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

// Render Services
function renderServices(filter = 'all') {
    servicesGrid.innerHTML = '';
    
    const filteredServices = filter === 'all' 
        ? servicesData 
        : servicesData.filter(service => service.category.includes(filter));
    
    filteredServices.forEach((service, index) => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', (index * 100));
        card.setAttribute('data-category', service.category.join(' '));
        
        card.innerHTML = `
            <div class="service-image">
                <img src="${service.image}" alt="${service.title}">
                <div class="service-icon">
                    ${service.icon.startsWith('<svg') ? service.icon : `<i class="${service.icon}"></i>`}
                </div>
            </div>
            <div class="service-content">
                <h3>${service.title}</h3>
                <p>${service.shortDesc}</p>
                <div class="service-meta">
                    <span class="service-time"><i class="far fa-clock"></i> ${service.time}</span>
                    <button class="service-btn" onclick="openModal(${service.id})">View Details</button>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => openModal(service.id));
        servicesGrid.appendChild(card);
    });
    
    // Reinitialize AOS for new elements
    AOS.refresh();
}

// Filter Services
function filterServices(category) {
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        }
    });
    
    renderServices(category);
}

// Open Modal
function openModal(serviceId) {
    const service = servicesData.find(s => s.id === serviceId);
    if (!service) return;
    
    document.getElementById('modal-title').textContent = service.title;
    document.getElementById('modal-icon').innerHTML = service.icon.startsWith('<svg') ? service.icon : `<i class="${service.icon}"></i>`;
    document.getElementById('modal-description').textContent = service.fullDesc;
    document.getElementById('modal-time').innerHTML = `<i class="far fa-clock"></i> Estimated Time: ${service.time}`;
    document.getElementById('modal-benefits').innerHTML = `<i class="fas fa-check-circle"></i> ${service.benefits}`;
    
    const includesHtml = `
        <h4>What's Included:</h4>
        <ul>
            ${service.includes.map(item => `<li>${item}</li>`).join('')}
        </ul>
    `;
    document.getElementById('modal-includes').innerHTML = includesHtml;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Smooth Scroll
function smoothScroll(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    
    closeMenu();
}

/**
 * Service Booking API Configuration
 */
const BOOKING_API_URL = 'http://localhost:3000/api/book-service';

/**
 * Enhanced Form Validation
 * @param {Object} formData - FormData object from the booking form
 * @returns {Object} - { isValid: boolean, errors: string[] }
 */
function validateBookingForm(formData) {
    const errors = [];
    
    // Get form values
    const name = formData.get('name')?.trim() || '';
    const phone = formData.get('phone')?.trim() || '';
    const email = formData.get('email')?.trim() || '';
    const vehicleType = formData.get('vehicle-type') || '';
    const brand = formData.get('brand')?.trim() || '';
    const model = formData.get('model')?.trim() || '';
    const serviceType = formData.get('service-type') || '';
    const date = formData.get('date') || '';
    const message = formData.get('message')?.trim() || '';
    
    // Validate Name
    if (!name || name.length < 2) {
        errors.push('Please enter your full name (at least 2 characters)');
    }
    
    // Validate Phone
    const phoneDigits = phone.replace(/\D/g, '');
    if (!phone || phoneDigits.length < 10) {
        errors.push('Please enter a valid 10-digit phone number');
    }
    
    // Validate Email (optional but must be valid if provided)
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push('Please enter a valid email address');
    }
    
    // Validate Vehicle Type
    if (!vehicleType) {
        errors.push('Please select your vehicle type');
    }
    
    // Validate Brand
    if (!brand || brand.length < 2) {
        errors.push('Please enter your vehicle brand');
    }
    
    // Validate Service Type
    if (!serviceType) {
        errors.push('Please select the service you need');
    }
    
    // Validate Date
    if (!date) {
        errors.push('Please select your preferred service date');
    } else {
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            errors.push('Please select a future date for your service');
        }
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors,
        data: {
            name,
            phone,
            email,
            'vehicle-type': vehicleType,
            brand,
            model,
            'service-type': serviceType,
            date,
            message
        }
    };
}

/**
 * Show form validation errors as a styled alert
 * @param {string[]} errors - Array of error messages
 */
function showValidationErrors(errors) {
    // Create error container if it doesn't exist
    let errorContainer = document.getElementById('form-validation-errors');
    if (!errorContainer) {
        errorContainer = document.createElement('div');
        errorContainer.id = 'form-validation-errors';
        errorContainer.style.cssText = `
            background: #fee2e2;
            border: 1px solid #ef4444;
            border-radius: 8px;
            padding: 15px 20px;
            margin-bottom: 20px;
            color: #991b1b;
            font-size: 14px;
            display: none;
        `;
        bookingForm.insertBefore(errorContainer, bookingForm.firstChild);
    }
    
    errorContainer.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
            <i class="fas fa-exclamation-triangle" style="color: #ef4444; font-size: 18px;"></i>
            <strong style="font-size: 16px;">Please correct the following errors:</strong>
        </div>
        <ul style="margin: 0; padding-left: 20px;">
            ${errors.map(err => `<li style="margin: 5px 0;">${err}</li>`).join('')}
        </ul>
    `;
    errorContainer.style.display = 'block';
    
    // Scroll to error container
    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Auto-hide after 8 seconds
    setTimeout(() => {
        errorContainer.style.display = 'none';
    }, 8000);
}

/**
 * Show success message
 * @param {string} message - Success message to display
 * @param {Object} details - Additional details to show
 */
function showSuccessMessage(message, details = {}) {
    // Create success container if it doesn't exist
    let successContainer = document.getElementById('form-success-message');
    if (!successContainer) {
        successContainer = document.createElement('div');
        successContainer.id = 'form-success-message';
        successContainer.style.cssText = `
            background: #dcfce7;
            border: 1px solid #22c55e;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 20px;
            color: #166534;
            font-size: 14px;
            display: none;
        `;
        bookingForm.insertBefore(successContainer, bookingForm.firstChild);
    }
    
    let detailsHtml = '';
    if (details.bookingId) {
        detailsHtml = `
            <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #86efac;">
                <strong>Booking Reference:</strong> ${details.bookingId}
            </div>
        `;
    }
    
    successContainer.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
            <i class="fas fa-check-circle" style="color: #22c55e; font-size: 24px;"></i>
            <strong style="font-size: 18px;">${message}</strong>
        </div>
        <p style="margin: 10px 0 0 0;">Our team will contact you shortly to confirm your appointment.</p>
        ${detailsHtml}
    `;
    successContainer.style.display = 'block';
    
    // Scroll to success message
    successContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Auto-hide after 10 seconds
    setTimeout(() => {
        successContainer.style.display = 'none';
    }, 10000);
}

/**
 * Update button state during submission
 * @param {HTMLElement} button - Submit button element
 * @param {string} state - 'loading', 'success', 'error', or 'reset'
 * @param {string} originalText - Original button text
 */
function updateButtonState(button, state, originalText) {
    const loadingHtml = '<span class="loading"></span> Processing...';
    const successHtml = '<i class="fas fa-check"></i> Submitted!';
    
    switch(state) {
        case 'loading':
            button.innerHTML = loadingHtml;
            button.disabled = true;
            button.style.opacity = '0.8';
            break;
        case 'success':
            button.innerHTML = successHtml;
            button.disabled = true;
            button.style.background = 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)';
            break;
        case 'error':
            button.innerHTML = originalText;
            button.disabled = false;
            button.style.opacity = '1';
            // Reset button style after a delay
            setTimeout(() => {
                button.style.background = '';
            }, 3000);
            break;
        case 'reset':
        default:
            button.innerHTML = originalText;
            button.disabled = false;
            button.style.opacity = '1';
            button.style.background = '';
    }
}

/**
 * Handle form submission with API integration
 * @param {Event} e - Form submit event
 */
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(bookingForm);
    const submitBtn = bookingForm.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    
    // Hide any existing messages
    const existingError = document.getElementById('form-validation-errors');
    const existingSuccess = document.getElementById('form-success-message');
    if (existingError) existingError.style.display = 'none';
    if (existingSuccess) existingSuccess.style.display = 'none';
    
    // Validate form
    const validation = validateBookingForm(formData);
    
    if (!validation.isValid) {
        showValidationErrors(validation.errors);
        // Shake animation on first error field
        const firstErrorField = validation.errors[0].toLowerCase().replace(/[^a-z]/g, '');
        const fieldMap = {
            'name': 'name',
            'phone': 'phone',
            'email': 'email',
            'vehicletype': 'vehicle-type',
            'brand': 'brand',
            'service': 'service-type',
            'date': 'date'
        };
        
        for (const [key, fieldId] of Object.entries(fieldMap)) {
            if (firstErrorField.includes(key)) {
                const field = document.getElementById(fieldId);
                if (field) {
                    field.style.animation = 'shake 0.5s ease';
                    field.style.borderColor = '#ef4444';
                    setTimeout(() => {
                        field.style.animation = '';
                        field.style.borderColor = '';
                    }, 500);
                }
                break;
            }
        }
        return;
    }
    
    // Show loading state
    updateButtonState(submitBtn, 'loading', originalText);
    
    try {
        // Send data to backend API
        const response = await fetch(BOOKING_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(validation.data)
        });
        
        const result = await response.json();
        
        if (response.ok && result.success) {
            // Success!
            console.log('✅ Booking submitted successfully:', result);
            updateButtonState(submitBtn, 'success', originalText);
            showSuccessMessage(result.message, { bookingId: result.bookingId });
            
            // Reset form after successful submission
            setTimeout(() => {
                bookingForm.reset();
                updateButtonState(submitBtn, 'reset', originalText);
            }, 2000);
        } else {
            // API returned error
            console.error('❌ Booking submission failed:', result);
            throw new Error(result.message || 'Failed to submit booking');
        }
        
    } catch (error) {
        // Network or server error
        console.error('❌ Error submitting booking:', error);
        updateButtonState(submitBtn, 'error', originalText);
        
        // Show user-friendly error message
        showValidationErrors([
            'Unable to submit booking. Please check your connection and try again.',
            'If the problem persists, please call us directly at +91 79802 74483'
        ]);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Create particles
    createParticles();
    
    // Render services
    renderServices();
    
    // Event listeners
    window.addEventListener('scroll', handleScroll);
    
    hamburger.addEventListener('click', toggleMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', smoothScroll);
    });
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterServices(btn.dataset.filter);
        });
    });
    
    modalClose.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    bookingForm.addEventListener('submit', handleFormSubmit);
    
    // Set minimum date for booking
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
});

// Counter Animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.trust-card span:last-child');
    
    counters.forEach(counter => {
        const text = counter.textContent;
        if (text.includes('10000+')) {
            counter.textContent = '0+';
            let count = 0;
            const target = 10000;
            const increment = target / 100;
            
            const timer = setInterval(() => {
                count += increment;
                if (count >= target) {
                    counter.textContent = '10000+';
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(count).toLocaleString() + '+';
                }
            }, 30);
        }
    });
}

// Intersection Observer for counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe cards
document.querySelectorAll('.trust-card').forEach(card => {
    statsObserver.observe(card);
});

// Lazy Loading Images
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
}, { rootMargin: '50px 0px', threshold: 0.01 });

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// Preload critical images
const preloadImages = [
    'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&q=80',
    'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80'
];

preloadImages.forEach(src => {
    const img = new Image();
    img.src = src;
});

// Add loaded class to body when page is fully loaded
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    AOS.refresh();
});

// Console log for debugging
console.log('ROY CAR CARE Website Loaded Successfully!');
console.log('Premium Car & Bike Service & Detailing Hub');

// ============================================
// PREMIUM GALLERY SLIDER FUNCTIONALITY - FIXED
// ============================================
function initGallerySlider() {
    const track = document.getElementById('gallery-track');
    const slides = track ? track.querySelectorAll('.gallery-slide') : [];
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');
    const dotsContainer = document.getElementById('gallery-dots');
    const progressBar = document.getElementById('progress-bar');
    const currentSlideEl = document.getElementById('current-slide');
    const totalSlidesEl = document.getElementById('total-slides');
    const sliderContainer = document.querySelector('.gallery-slider-container');
    
    if (!track || slides.length === 0) {
        console.warn('Gallery slides not found');
        return;
    }
    
    let currentIndex = 0;
    const totalSlides = slides.length;
    let touchStartX = 0;
    let touchEndX = 0;
    
    console.log(`🎠 Initializing gallery with ${totalSlides} slides`);
    
    // Set total slides count
    totalSlidesEl.textContent = totalSlides;
    
    // Ensure all slides have proper height and are visible
    slides.forEach((slide, index) => {
        slide.style.display = 'flex';
        slide.style.alignItems = 'center';
        slide.style.justifyContent = 'center';
    });
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'gallery-dot' + (index === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    const dots = dotsContainer.querySelectorAll('.gallery-dot');
    
    // Force show first slide immediately
    function showFirstSlide() {
        slides.forEach((slide, i) => {
            if (i === 0) {
                slide.classList.add('active');
                slide.style.opacity = '1';
                slide.style.visibility = 'visible';
                slide.style.transform = 'translateX(0)';
                // Force image display
                const img = slide.querySelector('img');
                if (img) {
                    img.style.opacity = '1';
                    img.style.visibility = 'visible';
                }
            } else {
                slide.classList.remove('active', 'prev');
                slide.style.opacity = '0';
                slide.style.visibility = 'hidden';
            }
        });
        
        // Update first dot
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === 0);
        });
        
        currentSlideEl.textContent = '1';
        progressBar.style.width = (100 / totalSlides) + '%';
    }
    
    // Update slide function
    function updateSlide(index) {
        // Update slides
        slides.forEach((slide, i) => {
            slide.classList.remove('active', 'prev');
            if (i === index) {
                slide.classList.add('active');
                slide.style.opacity = '1';
                slide.style.visibility = 'visible';
                slide.style.transform = 'translateX(0)';
            } else if (i < index) {
                slide.classList.add('prev');
                slide.style.opacity = '0';
                slide.style.visibility = 'hidden';
                slide.style.transform = 'translateX(-100px)';
            } else {
                slide.style.opacity = '0';
                slide.style.visibility = 'hidden';
                slide.style.transform = 'translateX(100px)';
            }
        });
        
        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        // Update progress bar
        const progress = ((index + 1) / totalSlides) * 100;
        progressBar.style.width = progress + '%';
        
        // Update counter with premium animation
        const prevSlideNum = currentSlideEl.textContent;
        currentSlideEl.textContent = index + 1;
        
        // Add slide change animation class
        currentSlideEl.classList.remove('slide-change');
        void currentSlideEl.offsetWidth; // Trigger reflow
        currentSlideEl.classList.add('slide-change');
        
        // Update aria
        track.setAttribute('aria-label', `Slide ${index + 1} of ${totalSlides}`);
    }
    
    // Go to specific slide
    function goToSlide(index) {
        currentIndex = index;
        updateSlide(currentIndex);
    }
    
    // Next slide
    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlide(currentIndex);
    }
    
    // Previous slide
    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateSlide(currentIndex);
    }
    
    // Event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });
    
    // Touch/swipe support
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
    
    // Mouse wheel navigation
    track.addEventListener('wheel', (e) => {
        e.preventDefault();
        if (e.deltaY > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }, { passive: false });
    
    // NO auto-play - Manual mode only
    
    // Initialize first slide immediately
    showFirstSlide();
    
    // Auto-play DISABLED - Manual mode only
    console.log('✅ Gallery Slider Initialized Successfully (Manual Mode)');
}

// Initialize gallery slider when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Small delay to ensure all elements are ready
    setTimeout(() => {
        initGallerySlider();
    }, 100);
});

// ============================================
// PREMIUM BUTTON TOUCHABLE ANIMATIONS
// ============================================

// Add ripple effect to buttons
document.querySelectorAll('.btn-nav').forEach(button => {
    button.addEventListener('click', function(e) {
        // Get click position
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Create ripple element
        const ripple = document.createElement('span');
        ripple.className = 'btn-ripple';
        ripple.style.cssText = `
            position: absolute;
            background: rgba(255, 255, 255, 0.4);
            border-radius: 50%;
            transform: scale(0);
            animation: btnRippleEffect 0.6s linear;
            pointer-events: none;
            width: 100px;
            height: 100px;
            left: ${x - 50}px;
            top: ${y - 50}px;
        `;
        
        // Add ripple animation keyframes if not exists
        if (!document.querySelector('#btnRippleStyle')) {
            const style = document.createElement('style');
            style.id = 'btnRippleStyle';
            style.textContent = `
                @keyframes btnRippleEffect {
                    to {
                        transform: scale(6);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Add ripple to button
        this.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

class LogoSparkleEngine {
    constructor() {
        this.container = null;
        this.sparkles = [];
        this.maxSparkles = 20;
        this.isRunning = false;
    }

    init() {
        this.container = document.querySelector('.logo-sparkles');
        if (!this.container) {
            console.warn('Logo sparkles container not found');
            return;
        }

        // Clear existing static sparkles
        this.container.innerHTML = '';

        // Create dynamic sparkles
        for (let i = 0; i < this.maxSparkles; i++) {
            this.createSparkle(i);
        }

        this.isRunning = true;
        this.animate();

        console.log(`✨ Logo sparkle engine initialized with ${this.maxSparkles} sparkles`);
    }

    createSparkle(index) {
        const sparkle = document.createElement('div');
        sparkle.className = 'dynamic-sparkle';
        
        // Random position around the logo
        const angle = (index / this.maxSparkles) * 360 + Math.random() * 20;
        const distance = 35 + Math.random() * 25; // Percentage from center
        
        const x = 50 + (Math.cos(angle * Math.PI / 180) * distance);
        const y = 50 + (Math.sin(angle * Math.PI / 180) * distance);
        
        // Random size
        const size = 3 + Math.random() * 5;
        
        // Random colors (silver, gold, white)
        const colors = ['#ffffff', '#e8eaed', '#c0c0c0', '#f4a261', '#e9c46a'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        sparkle.style.cssText = `
            position: absolute;
            left: ${x}%;
            top: ${y}%;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, ${color} 0%, transparent 70%);
            border-radius: 50%;
            opacity: 0;
            pointer-events: none;
            animation: sparkleFloat ${2 + Math.random() * 2}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
            box-shadow: 0 0 ${size * 2}px ${color}, 0 0 ${size * 4}px ${color};
        `;

        this.container.appendChild(sparkle);
        this.sparkles.push(sparkle);
    }

    animate() {
        if (!this.isRunning) return;

        // Subtle twinkle effect
        this.sparkles.forEach((sparkle, index) => {
            const currentOpacity = parseFloat(sparkle.style.opacity) || 0;
            
            // Random pulse
            if (Math.random() > 0.95) {
                sparkle.style.opacity = 0.3 + Math.random() * 0.7;
                sparkle.style.transform = `scale(${0.8 + Math.random() * 0.4})`;
            }
        });

        requestAnimationFrame(() => this.animate());
    }

    destroy() {
        this.isRunning = false;
        this.sparkles.forEach(sparkle => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        });
        this.sparkles = [];
    }
}

let logoSparkleEngine;

function initLogoSparkles() {
    logoSparkleEngine = new LogoSparkleEngine();
    logoSparkleEngine.init();
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        initLogoSparkles();
    }, 300);
});

