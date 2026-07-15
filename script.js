// ============================================
// DIVINE VILLA RESORT - JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ============================================
    // MOBILE MENU
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('open');
            document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
        });
    }

    mobileLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // ============================================
    // HERO SLIDESHOW - KEN BURNS EFFECT
    // ============================================
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.hero-indicator');
    let currentSlide = 0;
    const slideInterval = 6000; // 6 seconds per slide
    let slideTimer;

    function showSlide(index) {
        // Remove active from all slides
        slides.forEach(function(slide) {
            slide.classList.remove('active');
        });
        indicators.forEach(function(ind) {
            ind.classList.remove('active');
            // Reset progress animation
            const progress = ind.querySelector('.progress');
            if (progress) {
                progress.style.animation = 'none';
                progress.offsetHeight; // Trigger reflow
                progress.style.animation = '';
            }
        });

        // Add active to current slide
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function goToSlide(index) {
        currentSlide = index;
        showSlide(currentSlide);
        // Reset timer
        clearInterval(slideTimer);
        slideTimer = setInterval(nextSlide, slideInterval);
    }

    // Initialize slideshow
    if (slides.length > 0) {
        showSlide(0);
        slideTimer = setInterval(nextSlide, slideInterval);
    }

    // Indicator click handlers
    indicators.forEach(function(indicator, index) {
        indicator.addEventListener('click', function() {
            goToSlide(index);
        });
    });

    // ============================================
    // SCROLL ANIMATIONS - INTERSECTION OBSERVER
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate').forEach(function(el) {
        observer.observe(el);
    });

    // ============================================
    // TESTIMONIALS CAROUSEL
    // ============================================
    const testimonials = [
        {
            quote: "An absolutely divine experience from start to finish. The attention to detail, the warm hospitality, and the stunning ambiance made our anniversary truly unforgettable. We cannot wait to return.",
            name: "Sarah Mitchell",
            location: "Ibadan, Nigeria",
            avatar: "asset/fello.webp",
            rating: 5
        },
        {
            quote: "Divine Villa Resort exceeded every expectation. The executive room was immaculate, the fine dining was world-class, and the staff treated us like royalty. This is now our go-to destination for every special occasion.",
            name: "James & Emily Carter",
            location: "London, UK",
            avatar: "asset/uk.webp",
            rating: 5
        },
        {
            quote: "From the moment we arrived, we felt the warmth and luxury that defines Divine Villa. The Nigeria branch is a hidden gem with impeccable service and breathtaking surroundings. Highly recommended!",
            name: "Chioma Okafor",
            location: "Lagos, Nigeria",
            avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150",
            rating: 5
        },
        {
            quote: "The perfect blend of luxury and tranquility. The spa treatments were divine, the rooms were spectacular, and every meal was a culinary masterpiece. Divine Villa Resort is simply the best.",
            name: "hapiness Roberts",
            location: "Kaduna, Nigeria",
            avatar: "asset/happy.webp",
            rating: 5
        }
    ];

    let currentTestimonial = 0;
    let testimonialTimer;
    const testimonialInterval = 6000;

    const testimonialCard = document.getElementById('testimonialCard');
    const testimonialQuote = document.getElementById('testimonialQuote');
    const testimonialName = document.getElementById('testimonialName');
    const testimonialLocation = document.getElementById('testimonialLocation');
    const testimonialAvatar = document.getElementById('testimonialAvatar');
    const testimonialStars = document.getElementById('testimonialStars');
    const carouselDots = document.querySelectorAll('.carousel-dot');

    function updateStars(count) {
        let starsHTML = '';
        for (let i = 0; i < 5; i++) {
            starsHTML += i < count ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>';
        }
        return starsHTML;
    }

    function updateTestimonial(index) {
        if (!testimonialCard) return;

        testimonialCard.style.opacity = '0';
        testimonialCard.style.transform = 'translateY(20px)';

        setTimeout(function() {
            if (testimonialQuote) testimonialQuote.textContent = testimonials[index].quote;
            if (testimonialName) testimonialName.textContent = testimonials[index].name;
            if (testimonialLocation) testimonialLocation.textContent = testimonials[index].location;
            if (testimonialAvatar) testimonialAvatar.src = testimonials[index].avatar;
            if (testimonialStars) testimonialStars.innerHTML = updateStars(testimonials[index].rating);

            carouselDots.forEach(function(dot, i) {
                dot.classList.toggle('active', i === index);
            });

            testimonialCard.style.opacity = '1';
            testimonialCard.style.transform = 'translateY(0)';
        }, 300);
    }

    window.nextTestimonial = function() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        updateTestimonial(currentTestimonial);
    };

    window.prevTestimonial = function() {
        currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        updateTestimonial(currentTestimonial);
    };

    window.goToTestimonial = function(index) {
        currentTestimonial = index;
        updateTestimonial(currentTestimonial);
        clearInterval(testimonialTimer);
        testimonialTimer = setInterval(window.nextTestimonial, testimonialInterval);
    };

    // Initialize testimonials
    if (testimonials.length > 0) {
        updateTestimonial(0);
        testimonialTimer = setInterval(window.nextTestimonial, testimonialInterval);
    }

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ============================================
    // BUTTON CLICK HANDLERS
    // ============================================
    document.querySelectorAll('.booking-btn, .view-more-btn, .submit-btn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            if (!this.closest('form') && !this.closest('a')) {
                const text = this.textContent.trim();
                if (text.includes('Check Availability')) {
                    showNotification('Checking availability... Please contact us directly for bookings.', 'info');
                } else if (text.includes('View More')) {
                    showNotification('More rooms coming soon!', 'info');
                } else if (text.includes('Send Message')) {
                    showNotification('Thank you for your message! We will get back to you shortly.', 'success');
                }
            }
        });
    });

    // ============================================
    // NEWSLETTER FORM
    // ============================================
    const newsletterBtn = document.querySelector('.newsletter-form button');
    if (newsletterBtn) {
        newsletterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const input = this.previousElementSibling;
            if (input && input.value && input.value.includes('@')) {
                showNotification('Thank you for subscribing to our newsletter!', 'success');
                input.value = '';
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }

    // ============================================
    // CUSTOM NOTIFICATION SYSTEM
    // ============================================
    function showNotification(message, type) {
        // Remove existing notifications
        const existing = document.querySelector('.dv-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'dv-notification';
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            font-family: 'Montserrat', sans-serif;
            font-size: 0.9rem;
            font-weight: 500;
            z-index: 10000;
            animation: slideInRight 0.4s ease forwards;
            max-width: 350px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.15);
            ${type === 'success' ? 'background: linear-gradient(135deg, #25D366, #128C7E); color: white;' : 
              type === 'error' ? 'background: linear-gradient(135deg, #e74c3c, #c0392b); color: white;' :
              'background: linear-gradient(135deg, var(--gold), var(--gold-dark)); color: white;'}
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(function() {
            notification.style.animation = 'fadeInUp 0.4s ease reverse forwards';
            setTimeout(function() {
                notification.remove();
            }, 400);
        }, 3000);
    }

    // ============================================
    // PARALLAX EFFECT ON HERO
    // ============================================
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrolled = window.scrollY;
            const heroHeight = heroSection.offsetHeight;

            if (scrolled < heroHeight) {
                const parallaxValue = scrolled * 0.4;
                const activeSlide = document.querySelector('.hero-slide.active img');
                if (activeSlide) {
                    activeSlide.style.transform = 'scale(1.1) translateY(' + parallaxValue + 'px)';
                }
            }
        });
    }

    // ============================================
    // GALLERY LIGHTBOX (Simple)
    // ============================================
    document.querySelectorAll('.gallery-item').forEach(function(item) {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img) {
                const lightbox = document.createElement('div');
                lightbox.style.cssText = `
                    position: fixed;
                    top: 0; left: 0;
                    width: 100%; height: 100%;
                    background: rgba(0,0,0,0.9);
                    z-index: 10000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    animation: fadeIn 0.3s ease;
                `;

                const lightboxImg = document.createElement('img');
                lightboxImg.src = img.src;
                lightboxImg.style.cssText = `
                    max-width: 90%;
                    max-height: 90%;
                    object-fit: contain;
                    border-radius: 12px;
                    animation: scaleIn 0.3s ease;
                `;

                lightbox.appendChild(lightboxImg);
                document.body.appendChild(lightbox);
                document.body.style.overflow = 'hidden';

                lightbox.addEventListener('click', function() {
                    this.style.animation = 'fadeIn 0.3s ease reverse';
                    setTimeout(function() {
                        lightbox.remove();
                        document.body.style.overflow = '';
                    }, 300);
                });
            }
        });
    });

    // ============================================
    // COUNTER ANIMATION FOR STATS
    // ============================================
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat h3');
                statNumbers.forEach(function(stat) {
                    const target = parseInt(stat.textContent);
                    const suffix = stat.textContent.replace(/[0-9]/g, '');
                    let current = 0;
                    const increment = target / 50;
                    const timer = setInterval(function() {
                        current += increment;
                        if (current >= target) {
                            stat.textContent = target + suffix;
                            clearInterval(timer);
                        } else {
                            stat.textContent = Math.floor(current) + suffix;
                        }
                    }, 30);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ============================================
    // VIDEO SECTION - LOAD VIDEO ON CLICK
    // ============================================
    const playBtn = document.querySelector('.play-btn');
    const videoContainer = document.querySelector('.showcase-video-container');

    if (playBtn && videoContainer) {
        playBtn.addEventListener('click', function() {
            // Check if video already exists
            const existingVideo = videoContainer.querySelector('video');
            if (existingVideo) {
                if (existingVideo.paused) {
                    existingVideo.play();
                    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
                } else {
                    existingVideo.pause();
                    playBtn.innerHTML = '<i class="fas fa-play"></i>';
                }
                return;
            }

            // Create video element
            const video = document.createElement('video');
            video.autoplay = true;
            video.muted = true;
            video.loop = true;
            video.playsInline = true;
            video.style.cssText = 'width: 100%; height: 100%; object-fit: cover;';

            const source = document.createElement('source');
            source.src = 'https://player.vimeo.com/external/459389137.sd.mp4?s=d434f0a4f5c74d1452e5785823761436c7475a17&profile_id=164&oauth2_token_id=57447761';
            source.type = 'video/mp4';

            video.appendChild(source);

            // Remove placeholder
            const placeholder = videoContainer.querySelector('.showcase-video-placeholder');
            if (placeholder) placeholder.remove();

            videoContainer.appendChild(video);
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';

            showNotification('Video loaded successfully!', 'success');
        });
    }

    // ============================================
    // ACTIVE NAV LINK HIGHLIGHTING
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // ============================================
    // LAZY LOADING FOR IMAGES
    // ============================================
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(function(img) {
            imageObserver.observe(img);
        });
    }

    // ============================================
    // PRELOADER (Optional - can be added to HTML)
    // ============================================
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', function() {
            preloader.style.opacity = '0';
            setTimeout(function() {
                preloader.style.display = 'none';
            }, 500);
        });
    }

    console.log('Divine Villa Resort - All systems loaded successfully');

}); // End DOMContentLoaded


