document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const productsGrid = document.getElementById('products-grid');
    const cartIcon = document.getElementById('cart-icon');
    const cartCount = document.getElementById('cart-count');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const emptyCartMessage = document.querySelector('.empty-cart-message');

    // --- Product Data ---
    const products = [
        {
            id: 'watch1',
            name: 'Classic Chronograph',
            price: 499.99,
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
            description: 'A timeless piece with intricate details and precision.',
        },
        {
            id: 'watch2',
            name: 'Sporty Diver',
            price: 350.00,
            image: 'https://images.unsplash.com/photo-1620625515032-cca09328203c',
            description: 'Durable and water-resistant, perfect for adventure.',
        },
        {
            id: 'watch3',
            name: 'Elegant Minimalist',
            price: 280.50,
            image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12',
            description: 'Simple yet sophisticated, for everyday elegance.',
        },
        {
            id: 'watch4',
            name: 'Luxury Automatic',
            price: 1200.00,
            image: 'https://images.unsplash.com/photo-1596705608688-299f18dd1516',
            description: 'Self-winding movement with a luxurious finish.',
        },
        {
            id: 'watch5',
            name: 'Smart Hybrid Watch',
            price: 299.99,
            image: 'https://images.unsplash.com/photo-1629221191060-b60b73c9f280',
            description: 'Combines classic design with smart features.',
        },
        {
            id: 'watch6',
            name: 'Vintage Pocket Watch',
            price: 180.00,
            image: 'https://images.unsplash.com/photo-1605380531835-256627065961',
            description: 'A nostalgic piece, perfect for collectors.',
        },
    ];

    // --- Cart State ---
    let cart = JSON.parse(localStorage.getItem('timekeepersCart')) || [];

    // 1. Render Products
    function renderProducts() {
        productsGrid.innerHTML = '';

        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');

            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="description">${product.description}</p>
                <p class="price">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart-btn" data-id="${product.id}">
                    Add to Cart
                </button>
            `;

            productsGrid.appendChild(productCard);
        });

        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                addToCart(event.target.dataset.id);
            });
        });
    }

    // 2. Add to Cart
    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const existing = cart.find(item => item.id === productId);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        saveCart();
        updateCartDisplay();
        showCartSidebar();
    }

    // 3. Remove from Cart
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        updateCartDisplay();
    }

    // 4. Update Cart Display
    function updateCartDisplay() {
        cartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block';
        } else {
            emptyCartMessage.style.display = 'none';

            cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.classList.add('cart-item');

                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p class="price">$${item.price.toFixed(2)}</p>
                        <p class="quantity">Quantity: ${item.quantity}</p>
                    </div>
                    <button class="remove-item-btn" data-id="${item.id}">
                        Remove
                    </button>
                `;

                cartItemsContainer.appendChild(cartItem);
                total += item.price * item.quantity;
            });
        }

        cartTotalElement.textContent = `$${total.toFixed(2)}`;
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

        document.querySelectorAll('.remove-item-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                removeFromCart(event.target.dataset.id);
            });
        });
    }

    // 5. Toggle Sidebar
    function showCartSidebar() {
        cartSidebar.classList.add('active');
    }

    function hideCartSidebar() {
        cartSidebar.classList.remove('active');
    }

    // 6. Save Cart
    function saveCart() {
        localStorage.setItem('timekeepersCart', JSON.stringify(cart));
    }

    // 7. Checkout
    function checkout() {
        if (cart.length === 0) {
            alert("Your cart is empty. Please add items before checking out.");
            return;
        }

        alert(`Checking out with a total of $${cartTotalElement.textContent}. Thank you for your purchase!`);

        cart = [];
        saveCart();
        updateCartDisplay();
        hideCartSidebar();
    }

    // --- Event Listeners ---
    cartIcon.addEventListener('click', showCartSidebar);
    closeCartBtn.addEventListener('click', hideCartSidebar);
    checkoutBtn.addEventListener('click', checkout);

    // --- Initial Load ---
    renderProducts();
    updateCartDisplay();
});
