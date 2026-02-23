// Sample movie data with better image URLs
const movieData = {
    trending: [
        { id: 1, title: "Stranger Things", rating: "TV-MA", year: "2016", match: "98%", image: "https://picsum.photos/seed/strangerthings/200/113.jpg" },
        { id: 2, title: "The Crown", rating: "TV-MA", year: "2016", match: "95%", image: "https://picsum.photos/seed/thecrown/200/113.jpg" },
        { id: 3, title: "Ozark", rating: "TV-MA", year: "2017", match: "92%", image: "https://picsum.photos/seed/ozark/200/113.jpg" },
        { id: 4, title: "The Witcher", rating: "TV-MA", year: "2019", match: "90%", image: "https://picsum.photos/seed/witcher/200/113.jpg" },
        { id: 5, title: "Bridgerton", rating: "TV-MA", year: "2020", match: "88%", image: "https://picsum.photos/seed/bridgerton/200/113.jpg" },
        { id: 6, title: "Money Heist", rating: "TV-MA", year: "2017", match: "85%", image: "https://picsum.photos/seed/moneyheist/200/113.jpg" },
        { id: 7, title: "Dark", rating: "TV-MA", year: "2017", match: "82%", image: "https://picsum.photos/seed/dark/200/113.jpg" },
        { id: 8, title: "Narcos", rating: "TV-MA", year: "2015", match: "80%", image: "https://picsum.photos/seed/narcos/200/113.jpg" }
    ],
    "new-releases": [
        { id: 9, title: "Glass Onion", rating: "PG-13", year: "2022", match: "94%", image: "https://picsum.photos/seed/glassonion/200/113.jpg" },
        { id: 10, title: "The Gray Man", rating: "PG-13", year: "2022", match: "91%", image: "https://picsum.photos/seed/grayman/200/113.jpg" },
        { id: 11, title: "RRR", rating: "PG-13", year: "2022", match: "89%", image: "https://picsum.photos/seed/rrr/200/113.jpg" },
        { id: 12, title: "The Adam Project", rating: "PG-13", year: "2022", match: "87%", image: "https://picsum.photos/seed/adamproject/200/113.jpg" },
        { id: 13, title: "Spiderhead", rating: "R", year: "2022", match: "84%", image: "https://picsum.photos/seed/spiderhead/200/113.jpg" },
        { id: 14, title: "Purple Hearts", rating: "PG-13", year: "2022", match: "82%", image: "https://picsum.photos/seed/purplehearts/200/113.jpg" },
        { id: 15, title: "The Sea Beast", rating: "PG", year: "2022", match: "79%", image: "https://picsum.photos/seed/seabeast/200/113.jpg" },
        { id: 16, title: "Day Shift", rating: "R", year: "2022", match: "76%", image: "https://picsum.photos/seed/dayshift/200/113.jpg" }
    ],
    action: [
        { id: 17, title: "Extraction", rating: "R", year: "2020", match: "93%", image: "https://picsum.photos/seed/extraction/200/113.jpg" },
        { id: 18, title: "The Old Guard", rating: "R", year: "2020", match: "90%", image: "https://picsum.photos/seed/oldguard/200/113.jpg" },
        { id: 19, title: "6 Underground", rating: "R", year: "2019", match: "87%", image: "https://picsum.photos/seed/6underground/200/113.jpg" },
        { id: 20, title: "Red Notice", rating: "PG-13", year: "2021", match: "85%", image: "https://picsum.photos/seed/rednotice/200/113.jpg" },
        { id: 21, title: "Army of the Dead", rating: "R", year: "2021", match: "82%", image: "https://picsum.photos/seed/armydead/200/113.jpg" },
        { id: 22, title: "Triple Frontier", rating: "R", year: "2019", match: "79%", image: "https://picsum.photos/seed/triplefrontier/200/113.jpg" },
        { id: 23, title: "The Irishman", rating: "R", year: "2019", match: "76%", image: "https://picsum.photos/seed/irishman/200/113.jpg" },
        { id: 24, title: "Wheelman", rating: "R", year: "2017", match: "73%", image: "https://picsum.photos/seed/wheelman/200/113.jpg" }
    ],
    comedy: [
        { id: 25, title: "Don't Look Up", rating: "R", year: "2021", match: "91%", image: "https://picsum.photos/seed/dontlookup/200/113.jpg" },
        { id: 26, title: "The Bubble", rating: "R", year: "2022", match: "88%", image: "https://picsum.photos/seed/bubble/200/113.jpg" },
        { id: 27, title: "Thunder Force", rating: "PG-13", year: "2021", match: "85%", image: "https://picsum.photos/seed/thunderforce/200/113.jpg" },
        { id: 28, title: "The Wrong Missy", rating: "PG-13", year: "2020", match: "82%", image: "https://picsum.photos/seed/wrongmissy/200/113.jpg" },
        { id: 29, title: "Hubie Halloween", rating: "PG-13", year: "2020", match: "79%", image: "https://picsum.photos/seed/hubiehalloween/200/113.jpg" },
        { id: 30, title: "Eurovision", rating: "PG-13", year: "2020", match: "76%", image: "https://picsum.photos/seed/eurovision/200/113.jpg" },
        { id: 31, title: "Dolemite Is My Name", rating: "R", year: "2019", match: "73%", image: "https://picsum.photos/seed/dolemite/200/113.jpg" },
        { id: 32, title: "Always Be My Maybe", rating: "PG-13", year: "2019", match: "70%", image: "https://picsum.photos/seed/alwaysbemaybe/200/113.jpg" }
    ],
    horror: [
        { id: 33, title: "The Conjuring", rating: "R", year: "2013", match: "92%", image: "https://picsum.photos/seed/conjuring/200/113.jpg" },
        { id: 34, title: "Hereditary", rating: "R", year: "2018", match: "89%", image: "https://picsum.photos/seed/hereditary/200/113.jpg" },
        { id: 35, title: "A Quiet Place", rating: "PG-13", year: "2018", match: "86%", image: "https://picsum.photos/seed/quietplace/200/113.jpg" },
        { id: 36, title: "Get Out", rating: "R", year: "2017", match: "83%", image: "https://picsum.photos/seed/getout/200/113.jpg" },
        { id: 37, title: "It Follows", rating: "R", year: "2014", match: "80%", image: "https://picsum.photos/seed/itfollows/200/113.jpg" },
        { id: 38, title: "The Babadook", rating: "R", year: "2014", match: "77%", image: "https://picsum.photos/seed/babadook/200/113.jpg" },
        { id: 39, title: "Insidious", rating: "PG-13", year: "2010", match: "74%", image: "https://picsum.photos/seed/insidious/200/113.jpg" },
        { id: 40, title: "Sinister", rating: "R", year: "2012", match: "71%", image: "https://picsum.photos/seed/sinister/200/113.jpg" }
    ],
    documentaries: [
        { id: 41, title: "Our Planet", rating: "TV-G", year: "2019", match: "94%", image: "https://picsum.photos/seed/ourplanet/200/113.jpg" },
        { id: 42, title: "Tiger King", rating: "TV-MA", year: "2020", match: "91%", image: "https://picsum.photos/seed/tigerking/200/113.jpg" },
        { id: 43, title: "Making a Murderer", rating: "TV-MA", year: "2015", match: "88%", image: "https://picsum.photos/seed/makingamurderer/200/113.jpg" },
        { id: 44, title: "The Social Dilemma", rating: "PG-13", year: "2020", match: "85%", image: "https://picsum.photos/seed/socialdilemma/200/113.jpg" },
        { id: 45, title: "13th", rating: "TV-MA", year: "2016", match: "82%", image: "https://picsum.photos/seed/13th/200/113.jpg" },
        { id: 46, title: "Fyre", rating: "TV-MA", year: "2019", match: "79%", image: "https://picsum.photos/seed/fyre/200/113.jpg" },
        { id: 47, title: "Wild Wild Country", rating: "TV-MA", year: "2018", match: "76%", image: "https://picsum.photos/seed/wildwildcountry/200/113.jpg" },
        { id: 48, title: "The Last Dance", rating: "TV-MA", year: "2020", match: "73%", image: "https://picsum.photos/seed/lastdance/200/113.jpg" }
    ]
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load movies into carousels
    loadMovies();
    
    // Setup carousel functionality
    setupCarousels();
    
    // Setup navigation scroll effect
    setupNavigationScroll();
    
    // Setup search functionality
    setupSearch();
    
    // Setup profile dropdown
    setupProfileDropdown();
    
    // Setup hero buttons
    setupHeroButtons();
}

function loadMovies() {
    Object.keys(movieData).forEach(category => {
        const carousel = document.querySelector(`[data-category="${category}"]`);
        if (carousel) {
            const movieRow = carousel.querySelector('.movie-row');
            const movies = movieData[category];
            
            movies.forEach(movie => {
                const movieCard = createMovieCard(movie);
                movieRow.appendChild(movieCard);
            });
        }
    });
}

function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
        <img src="${movie.image}" alt="${movie.title}" loading="lazy">
        <div class="movie-info">
            <div class="movie-title">${movie.title}</div>
            <div class="movie-meta">${movie.match} Match • ${movie.rating} • ${movie.year}</div>
            <div class="movie-actions">
                <button class="movie-action-btn" onclick="playMovie(${movie.id})" title="Play">▶</button>
                <button class="movie-action-btn" onclick="addToMyList(${movie.id})" title="Add to My List">+</button>
                <button class="movie-action-btn" onclick="showMoreInfo(${movie.id})" title="More Info">ℹ</button>
            </div>
        </div>
    `;
    
    card.addEventListener('click', function(e) {
        if (!e.target.classList.contains('movie-action-btn')) {
            showMovieDetails(movie);
        }
    });
    
    return card;
}

function setupCarousels() {
    const carousels = document.querySelectorAll('.movie-carousel');
    
    carousels.forEach(carousel => {
        const leftBtn = carousel.querySelector('.carousel-btn-left');
        const rightBtn = carousel.querySelector('.carousel-btn-right');
        const movieRow = carousel.querySelector('.movie-row');
        
        if (leftBtn && rightBtn) {
            leftBtn.addEventListener('click', () => scrollCarousel(movieRow, 'left'));
            rightBtn.addEventListener('click', () => scrollCarousel(movieRow, 'right'));
        }
        
        // Add touch/swipe support for mobile
        let isDown = false;
        let startX;
        let scrollLeft;
        
        movieRow.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - movieRow.offsetLeft;
            scrollLeft = movieRow.scrollLeft;
        });
        
        movieRow.addEventListener('mouseleave', () => {
            isDown = false;
        });
        
        movieRow.addEventListener('mouseup', () => {
            isDown = false;
        });
        
        movieRow.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - movieRow.offsetLeft;
            const walk = (x - startX) * 2;
            movieRow.scrollLeft = scrollLeft - walk;
        });
    });
}

function scrollCarousel(movieRow, direction) {
    const scrollAmount = 200;
    const currentScroll = movieRow.scrollLeft;
    
    if (direction === 'left') {
        movieRow.scrollTo({
            left: Math.max(0, currentScroll - scrollAmount),
            behavior: 'smooth'
        });
    } else {
        const maxScroll = movieRow.scrollWidth - movieRow.clientWidth;
        movieRow.scrollTo({
            left: Math.min(maxScroll, currentScroll + scrollAmount),
            behavior: 'smooth'
        });
    }
}

function setupNavigationScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function setupSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

function performSearch() {
    const searchInput = document.querySelector('.search-input');
    const query = searchInput.value.trim();
    
    if (query) {
        console.log('Searching for:', query);
        // Implement search functionality here
        // For now, just log the search query
        searchInput.value = '';
        searchInput.blur();
    }
}

function setupProfileDropdown() {
    const profileDropdown = document.querySelector('.profile-dropdown');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    
    if (profileDropdown && dropdownMenu) {
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!profileDropdown.contains(e.target)) {
                dropdownMenu.style.opacity = '0';
                dropdownMenu.style.visibility = 'hidden';
            }
        });
    }
}

function setupHeroButtons() {
    const playBtn = document.querySelector('.btn-primary');
    const moreInfoBtn = document.querySelector('.btn-secondary');
    
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            console.log('Playing featured movie');
            // Implement play functionality
        });
    }
    
    if (moreInfoBtn) {
        moreInfoBtn.addEventListener('click', () => {
            console.log('Showing more info for featured movie');
            // Implement more info functionality
        });
    }
}

function playMovie(movieId) {
    console.log('Playing movie:', movieId);
    // Implement play functionality
}

function addToMyList(movieId) {
    console.log('Adding to My List:', movieId);
    // Implement add to list functionality
}

function showMoreInfo(movieId) {
    console.log('Showing more info for movie:', movieId);
    // Implement show more info functionality
}

function showMovieDetails(movie) {
    console.log('Movie details:', movie);
    // Implement movie details modal or navigation
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals or dropdowns
        const dropdownMenu = document.querySelector('.dropdown-menu');
        if (dropdownMenu) {
            dropdownMenu.style.opacity = '0';
            dropdownMenu.style.visibility = 'hidden';
        }
    }
});

// Lazy loading for images
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.remove('loading');
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    imageObserver.observe(img);
});

// Performance optimization - Debounce scroll events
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

// Debounced scroll handler for better performance
const debouncedScrollHandler = debounce(() => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);
