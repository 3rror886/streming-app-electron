// CineFlux - Streaming Premium Frontend Logic

// Curated high-fidelity content database with beautiful Unsplash images matching the reference designs
const MEDIA_DATABASE = [
    // Hero Featured / Anime
    {
        id: 'blade-of-silence',
        title: 'Blade of Silence',
        type: 'anime',
        tag: 'Destaque',
        backdrop: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1200&auto=format&fit=crop',
        poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=400&auto=format&fit=crop',
        year: 2025,
        rating: '4.8 ★',
        duration: '24 Episódios',
        description: 'Um guerreiro solitário caminha pelas sombras da chuva para desvendar um passado esquecido e combater a corrupção imperial com sua lâmina silenciosa.',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
        tags: ['Ação', 'Drama', 'Fantasia'],
        isHero: true,
        heroTagColor: 'tag-trend'
    },
    {
        id: 'deadpool-2',
        title: 'Deadpool 2',
        type: 'movies',
        tag: 'Popular',
        backdrop: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200&auto=format&fit=crop',
        poster: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=400&auto=format&fit=crop',
        year: 2022,
        rating: '8.6 ★',
        duration: '2h 01min',
        description: 'O mercenário tagarela Deadpool reúne uma equipe de mutantes brincalhões e rebeldes para proteger um jovem rapaz com habilidades sobrenaturais de um ciborgue brutamontes do futuro chamado Cable.',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        tags: ['Ação', 'Comédia', 'Ficção'],
        isHero: true,
        heroTagColor: 'tag-featured'
    },
    {
        id: 'glass-onion',
        title: 'Glass Onion: A Knives Out Mystery',
        type: 'movies',
        tag: 'Novo',
        backdrop: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop',
        poster: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=400&auto=format&fit=crop',
        year: 2023,
        rating: '7.8 ★',
        duration: '2h 19min',
        description: 'O mundialmente famoso detetive Benoit Blanc viaja para a Grécia para desvendar um mistério intrigante envolvendo um bilionário da tecnologia e seu grupo eclético de amigos.',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        tags: ['Mistério', 'Comédia', 'Drama'],
        isHero: true,
        heroTagColor: 'tag-new'
    },
    
    // Continue Watching
    {
        id: '1917',
        title: '1917',
        type: 'movies',
        banner: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600&auto=format&fit=crop',
        subtitle: 'Temporada 1 - 45min restantes',
        progress: 75,
        continueWatching: true,
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
    },
    {
        id: 'dune',
        title: 'Duna: Parte 2',
        type: 'movies',
        banner: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop',
        subtitle: '1h 12min restantes',
        progress: 40,
        continueWatching: true,
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'
    },
    {
        id: 'demon-slayer-continue',
        title: 'Demon Slayer: Hashira Training',
        type: 'animes',
        banner: 'https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=600&auto=format&fit=crop',
        subtitle: 'Episódio 4 - 12min restantes',
        progress: 55,
        continueWatching: true,
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4'
    },

    // Standard Grid - Movies
    {
        id: 'avengers-endgame',
        title: 'Vingadores: Ultimato',
        type: 'movies',
        poster: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=400&auto=format&fit=crop',
        year: 2019,
        rating: '8.4 ★',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
    },
    {
        id: 'cap-winter-soldier',
        title: 'Capitão América: O Soldado Invernal',
        type: 'movies',
        poster: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?q=80&w=400&auto=format&fit=crop',
        year: 2014,
        rating: '7.8 ★',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4'
    },
    {
        id: 'wolverine',
        title: 'The Wolverine',
        type: 'movies',
        poster: 'https://images.unsplash.com/photo-1608889175123-8ee362201f81?q=80&w=400&auto=format&fit=crop',
        year: 2013,
        rating: '6.7 ★',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4'
    },
    {
        id: 'spider-man-no-way',
        title: 'Homem-Aranha: Sem Volta Para Casa',
        type: 'movies',
        poster: 'https://images.unsplash.com/photo-1608889174649-414433726dd9?q=80&w=400&auto=format&fit=crop',
        year: 2021,
        rating: '8.2 ★',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4'
    },

    // Standard Grid - Anime
    {
        id: 'jujutsu-kaisen',
        title: 'Jujutsu Kaisen',
        type: 'animes',
        poster: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=400&auto=format&fit=crop',
        year: 2020,
        rating: '8.7 ★',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4'
    },
    {
        id: 'demon-slayer',
        title: 'Demon Slayer: Kimetsu no Yaiba',
        type: 'animes',
        poster: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400&auto=format&fit=crop',
        year: 2019,
        rating: '8.9 ★',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4'
    },
    {
        id: 'attack-on-titan',
        title: 'Attack on Titan',
        type: 'animes',
        poster: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?q=80&w=400&auto=format&fit=crop',
        year: 2013,
        rating: '9.1 ★',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4'
    },
    {
        id: 'chainsaw-man',
        title: 'Chainsaw Man',
        type: 'animes',
        poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400&auto=format&fit=crop',
        year: 2022,
        rating: '8.5 ★',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
    },

    // Standard Grid - Series
    {
        id: 'loki',
        title: 'Loki',
        type: 'series',
        poster: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=400&auto=format&fit=crop',
        year: 2021,
        rating: '8.2 ★',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
    },
    {
        id: 'you-series',
        title: 'Você (YOU)',
        type: 'series',
        poster: 'https://images.unsplash.com/photo-1512070679279-8988d32161be?q=80&w=400&auto=format&fit=crop',
        year: 2018,
        rating: '7.7 ★',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'
    },

    // Top 10 Today
    {
        id: 'the-last-of-us',
        title: 'The Last of Us',
        type: 'series',
        poster: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=400&auto=format&fit=crop',
        top10: 1,
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4'
    },
    {
        id: 'himym',
        title: 'How I Met Your Mother',
        type: 'series',
        poster: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=400&auto=format&fit=crop',
        top10: 2,
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
    },
    {
        id: 'daredevil',
        title: 'Demolidor (Daredevil)',
        type: 'series',
        poster: 'https://images.unsplash.com/photo-1608889174649-414433726dd9?q=80&w=400&auto=format&fit=crop',
        top10: 3,
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4'
    },
    {
        id: 'punisher',
        title: 'O Justiceiro (The Punisher)',
        type: 'series',
        poster: 'https://images.unsplash.com/photo-1608889175123-8ee362201f81?q=80&w=400&auto=format&fit=crop',
        top10: 4,
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4'
    },
    {
        id: 'game-of-thrones',
        title: 'Game of Thrones',
        type: 'series',
        poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=400&auto=format&fit=crop',
        top10: 5,
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4'
    }
];

// Application State
let continueWatchingList = MEDIA_DATABASE.filter(item => item.continueWatching);
let activeCategoryFilter = 'all';
let currentSearchQuery = '';
let currentSlideIndex = 0;
let slideInterval = null;

// DOM Elements
const mainHeader = document.getElementById('main-header');
const heroSlider = document.getElementById('hero-slider');
const sliderIndicators = document.getElementById('slider-indicators');
const searchInput = document.getElementById('search-input');
const continueGrid = document.getElementById('continue-grid');
const continueSection = document.getElementById('continue-section');
const catalogGrid = document.getElementById('catalog-grid');
const catalogTitle = document.getElementById('catalog-title');
const top10Grid = document.getElementById('top10-grid');
const top10Section = document.getElementById('top10-section');

// Video Player Elements
const videoModal = document.getElementById('video-modal');
const customVideo = document.getElementById('custom-video');
const playPauseBtn = document.getElementById('play-pause-btn');
const volumeBtn = document.getElementById('volume-btn');
const volumeSlider = document.getElementById('volume-slider');
const currentTimeDisplay = document.getElementById('current-time');
const totalDurationDisplay = document.getElementById('total-duration');
const videoProgressBar = document.getElementById('video-progress-bar');
const videoProgressArea = document.getElementById('video-progress-area');
const fullscreenBtn = document.getElementById('fullscreen-btn');
const closeModalBtn = document.getElementById('close-modal');
const toastContainer = document.getElementById('toast-container');

// SVG Path definitions for toggling
const PLAY_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
const PAUSE_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`;
const VOLUME_HIGH_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;
const VOLUME_MUTE_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`;

/* -----------------------------------------
   INIT
   ----------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    initHeroSlider();
    renderAllGrids();
    setupEventHandlers();
    startSliderTimer();
});

// Scroll detection to update header appearance
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        mainHeader.classList.add('scrolled');
    } else {
        mainHeader.classList.remove('scrolled');
    }
});

/* -----------------------------------------
   HERO SLIDER
   ----------------------------------------- */
function initHeroSlider() {
    const heroItems = MEDIA_DATABASE.filter(item => item.isHero);
    
    // Clear dynamic content (keep buttons)
    const existingSlides = heroSlider.querySelectorAll('.slide');
    existingSlides.forEach(s => s.remove());
    sliderIndicators.innerHTML = '';
    
    heroItems.forEach((item, index) => {
        // Create slide
        const slide = document.createElement('div');
        slide.className = `slide ${index === 0 ? 'active' : ''}`;
        slide.style.backgroundImage = `url('${item.backdrop}')`;
        
        slide.innerHTML = `
            <div class="slide-overlay"></div>
            <div class="slide-content">
                <span class="slide-tag ${item.heroTagColor}">${item.tag}</span>
                <h2 class="slide-title">${item.title}</h2>
                <div class="slide-meta">
                    <span class="rating-star">★</span>
                    <span>${item.rating.replace(' ★', '')} Rating</span>
                    <span>•</span>
                    <span>${item.duration}</span>
                    <span>•</span>
                    <span>${item.year}</span>
                </div>
                <p class="slide-desc">${item.description}</p>
                <div class="slide-actions">
                    <button class="btn btn-primary btn-play-main" data-video="${item.videoUrl}" data-title="${item.title}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                        Watch Now
                    </button>
                    <button class="btn btn-secondary btn-add-list" data-title="${item.title}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        My List
                    </button>
                </div>
            </div>
        `;
        
        heroSlider.appendChild(slide);
        
        // Create indicator diamond
        const indicator = document.createElement('div');
        indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
        indicator.addEventListener('click', () => {
            goToSlide(index);
            resetSliderTimer();
        });
        sliderIndicators.appendChild(indicator);
    });
}

function updateSlider() {
    const slides = heroSlider.querySelectorAll('.slide');
    const indicators = sliderIndicators.querySelectorAll('.indicator');
    
    slides.forEach((slide, idx) => {
        if (idx === currentSlideIndex) {
            slide.classList.add('active');
            indicators[idx].classList.add('active');
        } else {
            slide.classList.remove('active');
            indicators[idx].classList.remove('active');
        }
    });
}

function nextSlide() {
    const heroItems = MEDIA_DATABASE.filter(item => item.isHero);
    currentSlideIndex = (currentSlideIndex + 1) % heroItems.length;
    updateSlider();
}

function prevSlide() {
    const heroItems = MEDIA_DATABASE.filter(item => item.isHero);
    currentSlideIndex = (currentSlideIndex - 1 + heroItems.length) % heroItems.length;
    updateSlider();
}

function goToSlide(index) {
    currentSlideIndex = index;
    updateSlider();
}

function startSliderTimer() {
    slideInterval = setInterval(nextSlide, 6000);
}

function resetSliderTimer() {
    clearInterval(slideInterval);
    startSliderTimer();
}

/* -----------------------------------------
   GRID RENDERING
   ----------------------------------------- */
function renderAllGrids() {
    renderContinueWatching();
    renderCatalog();
    renderTop10();
}

// Render "Continue Watching"
function renderContinueWatching() {
    continueGrid.innerHTML = '';
    
    // Filter out based on search query if applicable
    const filteredList = continueWatchingList.filter(item => 
        item.title.toLowerCase().includes(currentSearchQuery.toLowerCase())
    );
    
    if (filteredList.length === 0 || activeCategoryFilter !== 'all') {
        continueSection.style.display = 'none';
        return;
    }
    
    continueSection.style.display = 'block';
    
    filteredList.forEach(item => {
        const card = document.createElement('div');
        card.className = 'continue-card';
        card.dataset.id = item.id;
        
        card.innerHTML = `
            <div class="continue-card-banner">
                <img src="${item.banner}" alt="${item.title}">
                <div class="continue-card-overlay">
                    <div class="continue-play-icon btn-play-card" data-video="${item.videoUrl}" data-title="${item.title}">
                        ▶
                    </div>
                </div>
                <div class="continue-progress-container">
                    <div class="continue-progress" style="width: ${item.progress}%"></div>
                </div>
            </div>
            <div class="continue-card-info">
                <div class="continue-info-text">
                    <div class="continue-title">${item.title}</div>
                    <div class="continue-subtitle">${item.subtitle}</div>
                </div>
                <div class="continue-remove" title="Remover da lista">
                    &times;
                </div>
            </div>
        `;
        
        // Remove item event
        card.querySelector('.continue-remove').addEventListener('click', (e) => {
            e.stopPropagation();
            removeContinueItem(item.id, card);
        });
        
        // Play action on card click
        card.addEventListener('click', () => {
            openVideoPlayer(item.videoUrl, item.title);
        });
        
        continueGrid.appendChild(card);
    });
}

function removeContinueItem(id, cardElement) {
    cardElement.classList.add('fade-out');
    
    // Wait for transition before removing from state and DOM
    setTimeout(() => {
        continueWatchingList = continueWatchingList.filter(item => item.id !== id);
        renderContinueWatching();
        showToast("Item removido de continuar assistindo");
    }, 450);
}

// Render Main Catalog (Excluding Hero items and Top10 items to keep lists clean, or rendering all)
function renderCatalog() {
    catalogGrid.innerHTML = '';
    
    // Filter database
    let list = MEDIA_DATABASE.filter(item => !item.continueWatching && !item.isHero && !item.top10);
    
    // Category Filter
    if (activeCategoryFilter !== 'all') {
        list = list.filter(item => item.type === activeCategoryFilter);
        catalogTitle.textContent = activeCategoryFilter === 'movies' ? 'Filmes Recomendados' : 
                                   activeCategoryFilter === 'series' ? 'Séries Recomendadas' : 'Animes Populares';
    } else {
        catalogTitle.textContent = 'Títulos em Destaque';
    }
    
    // Search filter
    if (currentSearchQuery !== '') {
        list = list.filter(item => item.title.toLowerCase().includes(currentSearchQuery.toLowerCase()));
    }
    
    if (list.length === 0) {
        catalogGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 40px 0;">Nenhum título encontrado.</div>`;
        return;
    }
    
    list.forEach(item => {
        const card = document.createElement('div');
        card.className = 'media-card';
        
        card.innerHTML = `
            <div class="card-img-container">
                <img class="card-img" src="${item.poster}" alt="${item.title}">
                <div class="card-overlay">
                    <div class="card-play-btn">▶</div>
                    <div class="card-info">
                        <div class="card-title">${item.title}</div>
                        <div class="card-meta">
                            <span>${item.year}</span>
                            <span>${item.rating}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card-details-static">
                <div class="static-title">${item.title}</div>
                <div class="static-meta">${item.year} • ${item.rating}</div>
            </div>
        `;
        
        card.addEventListener('click', () => {
            openVideoPlayer(item.videoUrl, item.title);
        });
        
        catalogGrid.appendChild(card);
    });
}

// Render Top 10 Hoje (BD Stream style layout)
function renderTop10() {
    top10Grid.innerHTML = '';
    
    let list = MEDIA_DATABASE.filter(item => item.top10).sort((a, b) => a.top10 - b.top10);
    
    // Filter search
    if (currentSearchQuery !== '') {
        list = list.filter(item => item.title.toLowerCase().includes(currentSearchQuery.toLowerCase()));
    }
    
    // If filtering by categories, check type
    if (activeCategoryFilter !== 'all') {
        list = list.filter(item => item.type === activeCategoryFilter);
    }
    
    if (list.length === 0) {
        top10Section.style.display = 'none';
        return;
    }
    
    top10Section.style.display = 'block';
    
    list.forEach(item => {
        const wrapper = document.createElement('div');
        wrapper.className = 'top10-item';
        
        wrapper.innerHTML = `
            <div class="top10-number">${item.top10}</div>
            <div class="top10-card">
                <img src="${item.poster}" alt="${item.title}">
                <div class="card-overlay" style="opacity: 0;">
                    <div class="card-play-btn" style="opacity: 0;">▶</div>
                </div>
            </div>
        `;
        
        // Sync hover effect of play button
        const card = wrapper.querySelector('.top10-card');
        const overlay = card.querySelector('.card-overlay');
        const playBtn = card.querySelector('.card-play-btn');
        
        card.addEventListener('mouseenter', () => {
            overlay.style.opacity = '1';
            playBtn.style.opacity = '1';
            playBtn.style.transform = 'translate(-50%, -50%) scale(1)';
        });
        
        card.addEventListener('mouseleave', () => {
            overlay.style.opacity = '0';
            playBtn.style.opacity = '0';
            playBtn.style.transform = 'translate(-50%, -50%) scale(0.8)';
        });
        
        card.addEventListener('click', () => {
            openVideoPlayer(item.videoUrl, item.title);
        });
        
        top10Grid.appendChild(wrapper);
    });
}

/* -----------------------------------------
   EVENTS & ACTIONS
   ----------------------------------------- */
function setupEventHandlers() {
    // Hero controls
    document.getElementById('slider-prev').addEventListener('click', () => {
        prevSlide();
        resetSliderTimer();
    });
    
    document.getElementById('slider-next').addEventListener('click', () => {
        nextSlide();
        resetSliderTimer();
    });
    
    // Category tabs
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            // Update active tab UI
            document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Sync Header Nav UI
            const cat = tab.dataset.filter;
            document.querySelectorAll('.nav-item').forEach(navItem => {
                if (navItem.dataset.category === cat) {
                    navItem.classList.add('active');
                } else {
                    navItem.classList.remove('active');
                }
            });
            
            activeCategoryFilter = cat;
            renderAllGrids();
        });
    });
    
    // Header navigation links
    document.querySelectorAll('.nav-item').forEach(navItem => {
        navItem.addEventListener('click', (e) => {
            e.preventDefault();
            const cat = navItem.dataset.category;
            
            // Sync Category Tabs UI
            document.querySelectorAll('.category-tab').forEach(tab => {
                if (tab.dataset.filter === cat) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });
            
            // Update nav item active state
            document.querySelectorAll('.nav-item').forEach(t => t.classList.remove('active'));
            navItem.classList.add('active');
            
            activeCategoryFilter = cat;
            renderAllGrids();
        });
    });

    // Footer nav clicks
    document.querySelectorAll('.footer-filter').forEach(f => {
        f.addEventListener('click', (e) => {
            e.preventDefault();
            const cat = f.dataset.filter;
            
            // Switch tabs
            document.querySelectorAll('.category-tab').forEach(tab => {
                if (tab.dataset.filter === cat) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });
            
            document.querySelectorAll('.nav-item').forEach(navItem => {
                if (navItem.dataset.category === cat) {
                    navItem.classList.add('active');
                } else {
                    navItem.classList.remove('active');
                }
            });
            
            activeCategoryFilter = cat;
            renderAllGrids();
            window.scrollTo({ top: 500, behavior: 'smooth' });
        });
    });
    
    // Search logic
    searchInput.addEventListener('input', (e) => {
        currentSearchQuery = e.target.value.trim();
        renderAllGrids();
    });
    
    // Watch list interactions inside slider (delegated event)
    heroSlider.addEventListener('click', (e) => {
        const targetBtn = e.target.closest('.btn-add-list');
        if (targetBtn) {
            const title = targetBtn.dataset.title;
            showToast(`"${title}" adicionado à sua lista!`);
        }
        
        const playBtn = e.target.closest('.btn-play-main');
        if (playBtn) {
            const videoUrl = playBtn.dataset.video;
            const title = playBtn.dataset.title;
            openVideoPlayer(videoUrl, title);
        }
    });
    
    // Video Custom controls setup
    playPauseBtn.addEventListener('click', togglePlay);
    customVideo.addEventListener('click', togglePlay);
    
    customVideo.addEventListener('timeupdate', updateVideoProgress);
    customVideo.addEventListener('loadedmetadata', () => {
        totalDurationDisplay.textContent = formatTime(customVideo.duration);
    });
    
    // Progress bar click scrubbing
    videoProgressArea.addEventListener('click', scrubVideo);
    
    // Volume controls
    volumeSlider.addEventListener('input', (e) => {
        const vol = e.target.value;
        customVideo.volume = vol;
        customVideo.muted = vol == 0;
        updateVolumeIcon(vol, customVideo.muted);
    });
    
    volumeBtn.addEventListener('click', () => {
        customVideo.muted = !customVideo.muted;
        updateVolumeIcon(customVideo.volume, customVideo.muted);
    });
    
    // Fullscreen action
    fullscreenBtn.addEventListener('click', toggleFullscreen);
    
    // Modal closing
    closeModalBtn.addEventListener('click', closeVideoPlayer);
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            closeVideoPlayer();
        }
    });
    
    // ESC key closes player
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoModal.classList.contains('active')) {
            closeVideoPlayer();
        }
    });
}

/* -----------------------------------------
   VIDEO PLAYER CONTROLS
   ----------------------------------------- */
function openVideoPlayer(videoUrl, title) {
    customVideo.src = videoUrl;
    videoModal.classList.add('active');
    customVideo.play().then(() => {
        playPauseBtn.innerHTML = PAUSE_SVG;
    }).catch(err => {
        console.log("Auto playback restriction or file issues: ", err);
    });
    showToast(`Carregando e reproduzindo: ${title}`);
}

function closeVideoPlayer() {
    customVideo.pause();
    customVideo.src = ""; // Unloads video source to save memory/resource leaks
    videoModal.classList.remove('active');
}

function togglePlay() {
    if (customVideo.paused) {
        customVideo.play();
        playPauseBtn.innerHTML = PAUSE_SVG;
    } else {
        customVideo.pause();
        playPauseBtn.innerHTML = PLAY_SVG;
    }
}

function updateVideoProgress() {
    if (customVideo.duration) {
        const percent = (customVideo.currentTime / customVideo.duration) * 100;
        videoProgressBar.style.width = `${percent}%`;
        currentTimeDisplay.textContent = formatTime(customVideo.currentTime);
    }
}

function scrubVideo(e) {
    const rect = videoProgressArea.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const duration = customVideo.duration;
    if (duration) {
        customVideo.currentTime = (clickX / width) * duration;
    }
}

function updateVolumeIcon(volume, isMuted) {
    if (isMuted || volume == 0) {
        volumeBtn.innerHTML = VOLUME_MUTE_SVG;
        volumeSlider.value = 0;
    } else {
        volumeBtn.innerHTML = VOLUME_HIGH_SVG;
        volumeSlider.value = volume;
    }
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        videoModal.requestFullscreen().catch(err => {
            console.error(`Error trying to enable fullscreen: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

/* -----------------------------------------
   TOAST SYSTEM
   ----------------------------------------- */
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <span class="toast-icon">✓</span>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Auto dismiss after 3 seconds
    setTimeout(() => {
        toast.classList.add('fade-out');
        // Wait for CSS animation slideOut before removing from DOM
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}
