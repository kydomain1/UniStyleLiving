// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Toggle search bar
function toggleSearch() {
    const searchBar = document.getElementById('searchBar');
    searchBar.classList.toggle('hidden');
    if (!searchBar.classList.contains('hidden')) {
        document.getElementById('searchInput').focus();
    }
}

// Toggle mobile menu
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('hidden');
}

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', function() {
        document.getElementById('mobileMenu').classList.add('hidden');
    });
});

// Form submissions
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        alert('Thank you for subscribing! We\'ll send updates to: ' + email);
        this.reset();
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Article database for search functionality
const articlesDatabase = [
    {
        id: 1,
        title: "Luxury Timepieces Investment Guide",
        excerpt: "Discover the world of luxury watch investments with our comprehensive guide to premium timepieces.",
        content: "In the realm of luxury investments, few categories offer the prestige and potential returns of high-end timepieces. From Patek Philippe to Rolex, luxury watches represent not just precision engineering but also tangible assets that can appreciate significantly over time.",
        category: "Fashion & Accessories",
        date: "March 15, 2025",
        url: "article-watches.html",
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        keywords: ["luxury", "watches", "investment", "timepieces", "Rolex", "Patek Philippe", "collectible", "premium"]
    },
    {
        id: 2,
        title: "Premium Skincare Routine",
        excerpt: "Elevate your skincare regimen with carefully curated luxury beauty products and expert recommendations.",
        content: "Transform your daily skincare routine into a luxurious self-care ritual with our selection of premium beauty products. From La Mer to SK-II, discover the science behind luxury skincare formulations.",
        category: "Health & Beauty",
        date: "April 2, 2025",
        url: "article-skincare.html",
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        keywords: ["skincare", "beauty", "premium", "luxury", "La Mer", "SK-II", "anti-aging", "routine"]
    },
    {
        id: 3,
        title: "Luxury Home Automation: Smart Sanctuary",
        excerpt: "Create an intelligent luxury home environment with cutting-edge smart home technology and premium automation systems.",
        content: "Experience the future of luxury living with intelligent home automation systems that seamlessly blend technology with sophistication. From Lutron lighting to Control4 systems.",
        category: "Home & Garden",
        date: "May 18, 2025",
        url: "article-smart-home.html",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        keywords: ["smart home", "automation", "luxury", "technology", "Lutron", "Control4", "intelligent", "premium"]
    },
    {
        id: 4,
        title: "Maldives Private Island Resorts",
        excerpt: "Discover the ultimate in luxury travel with exclusive private island resorts in the pristine waters of the Maldives.",
        content: "Escape to paradise with our curated selection of the most exclusive private island resorts in the Maldives. From overwater villas to personalized butler service.",
        category: "Travel & Accommodation",
        date: "June 10, 2025",
        url: "article-maldives.html",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        keywords: ["Maldives", "luxury travel", "private island", "resort", "overwater villa", "paradise", "exclusive", "vacation"]
    },
    {
        id: 5,
        title: "Premium Credit Cards: Maximizing Benefits",
        excerpt: "Unlock exclusive privileges and maximize rewards with our comprehensive guide to premium credit cards and their luxury benefits.",
        content: "Navigate the world of premium credit cards and discover how to maximize luxury benefits, from airport lounge access to exclusive dining experiences and travel perks.",
        category: "Finance & Insurance",
        date: "July 22, 2025",
        url: "article-credit-cards.html",
        image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        keywords: ["credit cards", "premium", "benefits", "rewards", "finance", "luxury", "travel", "privileges"]
    }
];

// Search functionality
function performSearch(query = null) {
    // Get search query
    const searchInput = document.getElementById('searchInput');
    const searchQuery = query || searchInput.value.trim().toLowerCase();
    
    if (searchQuery.length === 0) {
        displaySearchResults([], '');
        return;
    }
    
    // Search through articles
    const results = articlesDatabase.filter(article => {
        // Search in title
        const titleMatch = article.title.toLowerCase().includes(searchQuery);
        
        // Search in excerpt
        const excerptMatch = article.excerpt.toLowerCase().includes(searchQuery);
        
        // Search in content
        const contentMatch = article.content.toLowerCase().includes(searchQuery);
        
        // Search in category
        const categoryMatch = article.category.toLowerCase().includes(searchQuery);
        
        // Search in keywords
        const keywordsMatch = article.keywords.some(keyword => 
            keyword.toLowerCase().includes(searchQuery)
        );
        
        return titleMatch || excerptMatch || contentMatch || categoryMatch || keywordsMatch;
    });
    
    displaySearchResults(results, searchQuery);
}

// Display search results
function displaySearchResults(results, query) {
    // Remove existing search results
    removeSearchResults();
    
    if (query.length === 0) {
        return;
    }
    
    // Create results container
    const resultsContainer = document.createElement('div');
    resultsContainer.id = 'searchResults';
    resultsContainer.className = 'search-results';
    
    if (results.length === 0) {
        // No results found
        resultsContainer.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🔍</div>
                <h3>No articles found</h3>
                <p>No articles match your search for "<strong>${escapeHtml(query)}</strong>"</p>
                <p>Try searching for:</p>
                <div class="search-suggestions">
                    <button onclick="performSearch('luxury')" class="suggestion-btn">luxury</button>
                    <button onclick="performSearch('investment')" class="suggestion-btn">investment</button>
                    <button onclick="performSearch('skincare')" class="suggestion-btn">skincare</button>
                    <button onclick="performSearch('travel')" class="suggestion-btn">travel</button>
                    <button onclick="performSearch('smart home')" class="suggestion-btn">smart home</button>
                </div>
            </div>
        `;
    } else {
        // Display results
        const resultsHTML = `
            <div class="search-results-header">
                <h3>Search Results</h3>
                <p>Found ${results.length} article${results.length === 1 ? '' : 's'} for "<strong>${escapeHtml(query)}</strong>"</p>
                <button onclick="clearSearch()" class="clear-search-btn">×</button>
            </div>
            <div class="search-results-grid">
                ${results.map(article => `
                    <article class="search-result-card" onclick="window.open('${article.url}', '_blank')">
                        <div class="result-image">
                            <img src="${article.image}" alt="${escapeHtml(article.title)}" loading="lazy">
                            <div class="result-category">${article.category}</div>
                        </div>
                        <div class="result-content">
                            <h4>${highlightSearchTerm(article.title, query)}</h4>
                            <p class="result-excerpt">${highlightSearchTerm(article.excerpt, query)}</p>
                            <div class="result-meta">
                                <span class="result-date">${article.date}</span>
                                <span class="read-more">Read More →</span>
                            </div>
                        </div>
                    </article>
                `).join('')}
            </div>
        `;
        resultsContainer.innerHTML = resultsHTML;
    }
    
    // Insert results after search bar
    const searchBar = document.getElementById('searchBar');
    searchBar.parentNode.insertBefore(resultsContainer, searchBar.nextSibling);
    
    // Animate results appearance
    setTimeout(() => {
        resultsContainer.classList.add('show');
    }, 10);
}

// Highlight search terms
function highlightSearchTerm(text, query) {
    if (!query || query.length === 0) return escapeHtml(text);
    
    const escapedText = escapeHtml(text);
    const escapedQuery = escapeHtml(query);
    const regex = new RegExp(`(${escapedQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    
    return escapedText.replace(regex, '<mark>$1</mark>');
}

// Remove search results
function removeSearchResults() {
    const existingResults = document.getElementById('searchResults');
    if (existingResults) {
        existingResults.remove();
    }
}

// Clear search
function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.value = '';
    removeSearchResults();
    
    // Hide search bar
    const searchBar = document.getElementById('searchBar');
    searchBar.classList.add('hidden');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize search event listeners
function initializeSearch() {
    // Search button click event
    const searchButtons = document.querySelectorAll('.search-bar .luxury-button');
    searchButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            performSearch();
        });
    });
    
    // Enter key search
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch();
            }
        });
    }
    
    // Close search results when clicking outside
    document.addEventListener('click', function(e) {
        const searchBar = document.getElementById('searchBar');
        const searchResults = document.getElementById('searchResults');
        const searchBtn = document.querySelector('.search-btn');
        
        if (searchResults && 
            !searchBar.contains(e.target) && 
            !searchResults.contains(e.target) && 
            !searchBtn.contains(e.target)) {
            removeSearchResults();
        }
    });
}

// Observe all cards
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.category-card, .article-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
    
    // Initialize search functionality
    initializeSearch();
});
