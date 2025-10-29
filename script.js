// Navegación móvil
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menú móvil al hacer click en un enlace
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Scroll suave para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar transparente en scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Animaciones al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observar elementos para animaciones
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .gallery-item, .testimonial-card, .about-image, .about-text');
    animatedElements.forEach(el => {
        el.classList.add('scroll-fade');
        observer.observe(el);
    });
});

// Contador animado para estadísticas
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    }
    
    updateCounter();
}

// Inicializar contadores cuando estén visibles
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('h3');
            const targetValue = parseInt(statNumber.textContent);
            animateCounter(statNumber, targetValue);
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat').forEach(stat => {
    statObserver.observe(stat);
});

// Video player mejorado
const video = document.getElementById('mainVideo');
const videoOverlay = document.getElementById('videoOverlay');
const playButton = document.getElementById('playButton');

if (video && playButton && videoOverlay) {
    // Función para reproducir el video
    function playVideo() {
        video.play()
            .then(() => {
                videoOverlay.style.opacity = '0';
                videoOverlay.style.pointerEvents = 'none';
                setTimeout(() => {
                    videoOverlay.style.display = 'none';
                }, 300);
            })
            .catch(error => {
                console.error('Error al reproducir el video:', error);
                alert('No se pudo reproducir el video. Error: ' + error.message);
            });
    }

    // Función para pausar/reproducir
    function togglePlayPause() {
        if (video.paused) {
            playVideo();
        } else {
            video.pause();
        }
    }

    // Click en el botón de play del overlay
    playButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        playVideo();
    });

    // Click en todo el overlay
    videoOverlay.addEventListener('click', function(e) {
        if (e.target === videoOverlay || e.target === playButton || e.target.parentElement === playButton) {
            e.preventDefault();
            e.stopPropagation();
            playVideo();
        }
    });

    // Click directo en el video
    video.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        togglePlayPause();
    });

    // Cuando el video está en pausa, mostrar overlay
    video.addEventListener('pause', function() {
        if (video.currentTime < video.duration) {
            videoOverlay.style.display = 'flex';
            videoOverlay.style.opacity = '1';
            videoOverlay.style.pointerEvents = 'auto';
        }
    });

    // Cuando el video está reproduciéndose, ocultar overlay
    video.addEventListener('play', function() {
        videoOverlay.style.opacity = '0';
        videoOverlay.style.pointerEvents = 'none';
        setTimeout(() => {
            videoOverlay.style.display = 'none';
        }, 300);
    });

    // Mostrar overlay cuando el video termina
    video.addEventListener('ended', function() {
        videoOverlay.style.display = 'flex';
        videoOverlay.style.opacity = '1';
        videoOverlay.style.pointerEvents = 'auto';
        video.currentTime = 0;
    });

    // Inicializar estado del overlay
    videoOverlay.style.display = 'flex';
    videoOverlay.style.opacity = '1';
    videoOverlay.style.pointerEvents = 'auto';
}

// Galería con lightbox simple
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <img src="${img.src}" alt="${img.alt}">
                <button class="lightbox-close">&times;</button>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        // Cerrar lightbox
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
                document.body.removeChild(lightbox);
                document.body.style.overflow = 'auto';
            }
        });
    });
});

// Formulario de contacto
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simular envío del formulario
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;
        
        // Simular tiempo de envío
        setTimeout(() => {
            submitBtn.textContent = 'Mensaje Enviado ✓';
            submitBtn.style.background = '#28a745';
            
            // Resetear después de 3 segundos
            setTimeout(() => {
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 3000);
        }, 2000);
    });
}

// Scroll to top cuando se hace click en el logo
document.querySelector('.nav-logo').addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Efectos de hover en las cards de servicios
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Lazy loading para imágenes (simulado)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Detectar cuando el usuario scrollea hacia abajo o arriba
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const navbar = document.querySelector('.navbar');
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scrolling hacia abajo - ocultar navbar
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling hacia arriba - mostrar navbar
        navbar.style.transform = 'translateY(0)';
    }
    lastScrollTop = scrollTop;
});

// Parallax effect para el hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImg = document.querySelector('.hero-img');
    if (heroImg) {
        heroImg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Agregar clase active al nav link actual
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Cargar datos dinámicos (simulado)
function loadDynamicContent() {
    // Simular carga de contenido adicional
    const loadingElements = document.querySelectorAll('.loading');
    loadingElements.forEach(element => {
        setTimeout(() => {
            element.style.display = 'none';
        }, Math.random() * 2000 + 1000);
    });
}

// Inicializar todo cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    lazyLoadImages();
    loadDynamicContent();
    
    // Agregar clase para animaciones CSS
    document.body.classList.add('loaded');
    
    // Precargar imágenes críticas
    const criticalImages = [
        'assets/images/hero-bg.jpg',
        'assets/images/logo.png'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});

// Manejo de errores para imágenes
document.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbiBubyBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg==';
        e.target.alt = 'Imagen no disponible';
    }
}, true);

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Tiempo de carga:', perfData.loadEventEnd - perfData.fetchStart, 'ms');
        }, 0);
    });
}

// CSS adicional para efectos JavaScript
const additionalStyles = `
    <style>
        .lightbox {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        }

        .lightbox-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
        }

        .lightbox-content img {
            width: 100%;
            height: auto;
            border-radius: 10px;
        }

        .lightbox-close {
            position: absolute;
            top: -40px;
            right: -40px;
            background: white;
            border: none;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            font-size: 20px;
            cursor: pointer;
            color: #333;
        }

        .nav-link.active {
            color: #667eea !important;
        }

        .nav-link.active::after {
            width: 100% !important;
        }

        .navbar {
            transition: transform 0.3s ease;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .service-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', additionalStyles);