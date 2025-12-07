// Effet de particules
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const colors = ['#00853f', '#00b359', '#fd0', '#e6b800'];
    
    if (particlesContainer) {
        // Nettoyer les particules existantes
        particlesContainer.innerHTML = '';
        
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Propriétés aléatoires
            const size = Math.random() * 10 + 2;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const delay = Math.random() * 15;
            const duration = Math.random() * 10 + 15;
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            particle.style.width = ${size}px;
            particle.style.height = ${size}px;
            particle.style.left = ${posX}%;
            particle.style.top = ${posY}%;
            particle.style.animationDelay = ${delay}s;
            particle.style.animationDuration = ${duration}s;
            particle.style.backgroundColor = color;
            
            particlesContainer.appendChild(particle);
        }
    }
}

// Menu mobile
function setupMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.innerHTML = navLinks.classList.contains('active') ? 
                '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });
    }
}

// Tabs des programmes
function setupProgramTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Supprimer la classe active de tous les boutons
            tabBtns.forEach(b => b.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Masquer tous les contenus d'onglets
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Afficher le contenu de l'onglet correspondant
            const tabId = this.getAttribute('data-tab');
            const tabContent = document.getElementById(${tabId}-tab);
            if (tabContent) {
                tabContent.classList.add('active');
            }
        });
    });
}

// Animation au défilement
function setupScrollAnimation() {
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// Navigation fluide
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Fermer le menu mobile si ouvert
                const navLinks = document.getElementById('navLinks');
                const hamburger = document.getElementById('hamburger');
                
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    if (hamburger) {
                        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
                    }
                }
            }
        });
    });
}

// Formulaire de contact
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Animation de succès
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Envoyé !';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                contactForm.reset();
            }, 2000);
        });
    }
}

// Animation des éléments au défilement
function setupScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    document.querySelectorAll('section, .news-card, .program-card, .team-member').forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Initialisation du lecteur vidéo
function setupVideoPlayer() {
    const videoPlayers = document.querySelectorAll('video');
    
    videoPlayers.forEach(player => {
        // Ajouter des contrôles personnalisés
        player.removeAttribute('controls');
        
        const controls = document.createElement('div');
        controls.className = 'video-controls';
        controls.innerHTML = `
            <button class="play-btn"><i class="fas fa-play"></i></button>
            <div class="progress-bar">
                <div class="progress"></div>
            </div>
            <button class="fullscreen-btn"><i class="fas fa-expand"></i></button>
        `;
        
        player.parentNode.insertBefore(controls, player.nextSibling);
        
        // Contrôles de lecture
        const playBtn = controls.querySelector('.play-btn');
        playBtn.addEventListener('click', () => {
            if (player.paused) {
                player.play();
                playBtn.innerHTML = '<i class="fas fa-pause"></i>';
            } else {
                player.pause();
                playBtn.innerHTML = '<i class="fas fa-play"></i>';
            }
        });
        
        // Barre de progression
        const progressBar = controls.querySelector('.progress');
        player.addEventListener('timeupdate', () => {
            const percent = (player.currentTime / player.duration) * 100;
            progressBar.style.width = ${percent}%;
        });
        
        // Plein écran
        const fullscreenBtn = controls.querySelector('.fullscreen-btn');
        fullscreenBtn.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                player.parentElement.requestFullscreen().catch(err => {
                    console.error(Erreur lors du passage en plein écran: ${err.message});
                });
            } else {
                document.exitFullscreen();
            }
        });
    });
}

// Filtres d'actualités
function setupNewsFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const newsCards = document.querySelectorAll('.news-card');
    
    if (filterBtns.length > 0 && newsCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Supprimer la classe active de tous les boutons
                filterBtns.forEach(b => b.classList.remove('active'));
                
                // Ajouter la classe active au bouton cliqué
                this.classList.add('active');
                
                // Filtrer les actualités
                const filter = this.textContent.toLowerCase();
                
                newsCards.forEach(card => {
                    if (filter === 'toutes') {
                        card.style.display = 'block';
                    } else {
                        const category = card.querySelector('.news-category').textContent.toLowerCase();
                        if (category.includes(filter)) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    }
                });
            });
        });
    }
}

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    setupMobileMenu();
    setupProgramTabs();
    setupScrollAnimation();
    setupSmoothScrolling();
    setupContactForm();
    setupScrollAnimations();
    setupVideoPlayer();
    setupNewsFilters();
    
    // Re-créer les particules lors du redimensionnement
    window.addEventListener('resize', createParticles);
});