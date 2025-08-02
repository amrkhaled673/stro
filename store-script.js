// E-commerce Store JavaScript - متجر عمرو
// Modern Arabic online store with full shopping cart functionality

document.addEventListener('DOMContentLoaded', function() {
    
    // Sample products data
    const products = [
        {
            id: 1,
            name: 'لابتوب Dell XPS 13',
            category: 'electronics',
            price: 3999,
            oldPrice: 4499,
            description: 'لابتوب عالي الأداء مثالي للعمل والدراسة',
            image: '💻',
            badge: 'خصم 11%',
            rating: 4.8,
            inStock: true
        },
        {
            id: 2,
            name: 'آيفون 15 برو',
            category: 'electronics',
            price: 4299,
            oldPrice: null,
            description: 'أحدث هاتف من آبل بكاميرا متطورة',
            image: '📱',
            badge: 'جديد',
            rating: 4.9,
            inStock: true
        },
        {
            id: 3,
            name: 'قميص قطني أنيق',
            category: 'fashion',
            price: 149,
            oldPrice: 199,
            description: 'قميص قطني عالي الجودة بتصميم عصري',
            image: '👔',
            badge: 'خصم 25%',
            rating: 4.5,
            inStock: true
        },
        {
            id: 4,
            name: 'حذاء رياضي Nike',
            category: 'sports',
            price: 599,
            oldPrice: 699,
            description: 'حذاء رياضي مريح للجري والتمارين',
            image: '👟',
            badge: 'خصم 14%',
            rating: 4.7,
            inStock: true
        },
        {
            id: 5,
            name: 'كتاب تطوير الذات',
            category: 'books',
            price: 89,
            oldPrice: null,
            description: 'كتاب ملهم لتطوير الشخصية والنجاح',
            image: '📚',
            badge: 'الأكثر مبيعاً',
            rating: 4.6,
            inStock: true
        },
        {
            id: 6,
            name: 'مجموعة العناية بالبشرة',
            category: 'beauty',
            price: 299,
            oldPrice: 399,
            description: 'مجموعة متكاملة للعناية بالبشرة',
            image: '🧴',
            badge: 'خصم 25%',
            rating: 4.4,
            inStock: true
        },
        {
            id: 7,
            name: 'طقم أواني المطبخ',
            category: 'home',
            price: 449,
            oldPrice: 549,
            description: 'طقم أواني عالي الجودة للمطبخ العصري',
            image: '🍳',
            badge: 'خصم 18%',
            rating: 4.3,
            inStock: true
        },
        {
            id: 8,
            name: 'ساعة ذكية Apple Watch',
            category: 'electronics',
            price: 1599,
            oldPrice: 1799,
            description: 'ساعة ذكية متطورة لتتبع الصحة واللياقة',
            image: '⌚',
            badge: 'خصم 11%',
            rating: 4.8,
            inStock: true
        }
    ];

    // Shopping cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let currentFilter = 'all';
    let displayedProducts = 4;

    // DOM Elements
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const cartIcon = document.getElementById('cart-icon');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartClose = document.getElementById('cart-close');
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const productsGrid = document.getElementById('products-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const loadMoreBtn = document.getElementById('load-more-btn');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.querySelector('.search-btn');
    const productModal = document.getElementById('product-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body');
    const checkoutBtn = document.getElementById('checkout-btn');
    const contactForm = document.getElementById('contact-form');

    // Initialize
    init();

    function init() {
        updateCartUI();
        renderProducts();
        setupEventListeners();
        setupNavigation();
        setupCategoryCards();
    }

    // Navigation functionality
    function setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Close mobile menu
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                }
            });
        });

        // Active navigation highlighting
        const sections = document.querySelectorAll('section[id]');
        
        function highlightNavLink() {
            const scrollPosition = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                const correspondingNavLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    if (correspondingNavLink) {
                        correspondingNavLink.classList.add('active');
                    }
                }
            });
        }
        
        window.addEventListener('scroll', highlightNavLink);
    }

    // Setup category cards
    function setupCategoryCards() {
        const categoryCards = document.querySelectorAll('.category-card');
        
        categoryCards.forEach(card => {
            card.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                
                // Scroll to products section
                document.getElementById('products').scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Filter products by category
                setTimeout(() => {
                    filterProducts(category);
                }, 500);
            });
        });
    }

    // Event listeners
    function setupEventListeners() {
        // Mobile navigation toggle
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }

        // Cart sidebar
        if (cartIcon) {
            cartIcon.addEventListener('click', function() {
                cartSidebar.classList.add('active');
            });
        }

        if (cartClose) {
            cartClose.addEventListener('click', function() {
                cartSidebar.classList.remove('active');
            });
        }

        // Product filters
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                filterProducts(filter);
            });
        });

        // Load more products
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', function() {
                displayedProducts += 4;
                renderProducts();
            });
        }

        // Search functionality
        if (searchInput && searchBtn) {
            searchBtn.addEventListener('click', performSearch);
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    performSearch();
                }
            });
        }

        // Modal close
        if (modalClose) {
            modalClose.addEventListener('click', function() {
                productModal.classList.remove('active');
            });
        }

        // Close modal when clicking outside
        if (productModal) {
            productModal.addEventListener('click', function(e) {
                if (e.target === productModal) {
                    productModal.classList.remove('active');
                }
            });
        }

        // Checkout
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', handleCheckout);
        }

        // Contact form
        if (contactForm) {
            contactForm.addEventListener('submit', handleContactForm);
        }

        // Close cart when clicking outside
        document.addEventListener('click', function(e) {
            if (!cartSidebar.contains(e.target) && !cartIcon.contains(e.target)) {
                cartSidebar.classList.remove('active');
            }
        });
    }

    // Filter products
    function filterProducts(filter) {
        currentFilter = filter;
        displayedProducts = 4;
        
        // Update filter buttons
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-filter') === filter) {
                btn.classList.add('active');
            }
        });
        
        renderProducts();
    }

    // Search products
    function performSearch() {
        const query = searchInput.value.trim().toLowerCase();
        if (!query) return;
        
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)
        );
        
        renderFilteredProducts(filteredProducts);
        
        // Scroll to products section
        document.getElementById('products').scrollIntoView({
            behavior: 'smooth'
        });
    }

    // Render products
    function renderProducts() {
        let filteredProducts = products;
        
        if (currentFilter !== 'all') {
            filteredProducts = products.filter(product => product.category === currentFilter);
        }
        
        const productsToShow = filteredProducts.slice(0, displayedProducts);
        renderFilteredProducts(productsToShow);
        
        // Show/hide load more button
        if (loadMoreBtn) {
            loadMoreBtn.style.display = filteredProducts.length > displayedProducts ? 'inline-block' : 'none';
        }
    }

    // Render filtered products
    function renderFilteredProducts(productsToRender) {
        if (!productsGrid) return;
        
        productsGrid.innerHTML = '';
        
        productsToRender.forEach(product => {
            const productCard = createProductCard(product);
            productsGrid.appendChild(productCard);
        });
    }

    // Create product card
    function createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card fade-in';
        card.setAttribute('data-category', product.category);
        
        card.innerHTML = `
            <div class="product-image">
                <span style="font-size: 4rem;">${product.image}</span>
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    <span class="price-current">${product.price} ريال</span>
                    ${product.oldPrice ? `<span class="price-old">${product.oldPrice} ريال</span>` : ''}
                </div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> أضف للسلة
                    </button>
                    <button class="btn-wishlist" onclick="showProductModal(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
        `;
        
        return card;
    }

    // Add to cart
    window.addToCart = function(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        
        updateCartUI();
        saveCart();
        showNotification('تم إضافة المنتج إلى السلة بنجاح!', 'success');
    };

    // Remove from cart
    window.removeFromCart = function(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCartUI();
        saveCart();
        showNotification('تم حذف المنتج من السلة', 'info');
    };

    // Update quantity
    window.updateQuantity = function(productId, change) {
        const item = cart.find(item => item.id === productId);
        if (!item) return;
        
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        
        updateCartUI();
        saveCart();
    };

    // Update cart UI
    function updateCartUI() {
        // Update cart count
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCount) {
            cartCount.textContent = totalItems;
            cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
        }
        
        // Update cart total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (cartTotal) {
            cartTotal.textContent = total.toLocaleString();
        }
        
        // Render cart items
        renderCartItems();
    }

    // Render cart items
    function renderCartItems() {
        if (!cartItems) return;
        
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: #666;">
                    <i class="fas fa-shopping-cart" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.3;"></i>
                    <p>السلة فارغة</p>
                </div>
            `;
            return;
        }
        
        cartItems.innerHTML = '';
        
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    ${item.image}
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${item.price} ريال</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button onclick="removeFromCart(${item.id})" style="margin-right: auto; background: none; border: none; color: #e74c3c; cursor: pointer;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            
            cartItems.appendChild(cartItem);
        });
    }

    // Show product modal
    window.showProductModal = function(productId) {
        const product = products.find(p => p.id === productId);
        if (!product || !productModal || !modalBody) return;
        
        modalBody.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: center;">
                <div style="text-align: center; font-size: 8rem;">
                    ${product.image}
                </div>
                <div>
                    <h2 style="margin-bottom: 1rem; color: #2c3e50;">${product.name}</h2>
                    <p style="margin-bottom: 1rem; color: #666; line-height: 1.6;">${product.description}</p>
                    <div style="margin-bottom: 1rem;">
                        <span style="font-size: 1.5rem; font-weight: bold; color: #e74c3c;">${product.price} ريال</span>
                        ${product.oldPrice ? `<span style="margin-right: 1rem; color: #999; text-decoration: line-through;">${product.oldPrice} ريال</span>` : ''}
                    </div>
                    <div style="margin-bottom: 1.5rem;">
                        <span style="color: #f39c12;">
                            ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                        </span>
                        <span style="margin-right: 0.5rem; color: #666;">(${product.rating})</span>
                    </div>
                    <button onclick="addToCart(${product.id}); document.getElementById('product-modal').classList.remove('active');" 
                            class="btn btn-primary" style="width: 100%; margin-bottom: 1rem;">
                        <i class="fas fa-cart-plus"></i> أضف إلى السلة
                    </button>
                    <div style="color: #27ae60; font-weight: 600;">
                        <i class="fas fa-check-circle"></i> متوفر في المخزون
                    </div>
                </div>
            </div>
        `;
        
        productModal.classList.add('active');
    };

    // Handle checkout
    function handleCheckout() {
        if (cart.length === 0) {
            showNotification('السلة فارغة! أضف منتجات أولاً', 'error');
            return;
        }
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        showNotification(`تم تأكيد طلبك! ${itemCount} منتج بقيمة ${total.toLocaleString()} ريال`, 'success');
        
        // Clear cart
        cart = [];
        updateCartUI();
        saveCart();
        cartSidebar.classList.remove('active');
    }

    // Handle contact form
    function handleContactForm(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        if (!name || !email || !subject || !message) {
            showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
            return;
        }
        
        showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً', 'success');
        e.target.reset();
    }

    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Save cart to localStorage
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            hideNotification(notification);
        }, 5000);
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            hideNotification(notification);
        });
    }

    function hideNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    // Add notification styles if not already present
    if (!document.querySelector('style[data-notification-styles]')) {
        const notificationStyles = document.createElement('style');
        notificationStyles.setAttribute('data-notification-styles', 'true');
        notificationStyles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                max-width: 400px;
                background: white;
                border-radius: 8px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                z-index: 10000;
                transform: translateX(450px);
                transition: all 0.3s ease;
                border-left: 4px solid #3498db;
            }
            .notification.show {
                transform: translateX(0);
            }
            .notification-success {
                border-left-color: #27ae60;
            }
            .notification-error {
                border-left-color: #e74c3c;
            }
            .notification-content {
                padding: 15px 20px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .notification-message {
                font-size: 0.9rem;
                line-height: 1.4;
            }
            .notification-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #999;
                margin-right: 10px;
            }
            .notification-close:hover {
                color: #666;
            }
        `;
        document.head.appendChild(notificationStyles);
    }

    console.log('🛒 Store JavaScript loaded successfully! - تم تحميل متجر JavaScript بنجاح');
});
