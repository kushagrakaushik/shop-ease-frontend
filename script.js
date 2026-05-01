const API_URL = 'http://127.0.0.1:5000';

document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    updateCartBadge();
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            document.querySelectorAll('.product-card').forEach(card => {
                const title = card.querySelector('.product-title').innerText.toLowerCase();
                const category = card.querySelector('.product-category').innerText.toLowerCase();
                if (title.includes(term) || category.includes(term)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
});

let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        badge.innerText = cartItems.length;
    }
}

window.addToCart = function(event, product) {
    cartItems.push(product);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartBadge();
    
    const btn = event.currentTarget;
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Added! <i class="fa-solid fa-check"></i>';
    btn.style.background = '#10b981';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
    }, 1500);
};

async function fetchProducts() {
    const container = document.getElementById('products-container');
    
    try {
        const response = await fetch(`${API_URL}/products`);
        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }
        const products = await response.json();
        
        container.innerHTML = '';
        
        if (products.length === 0) {
            container.innerHTML = '<p>No products found. Add some!</p>';
            return;
        }
        
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            
            card.innerHTML = `
                <div class="product-image-wrapper">
                    <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/200'">
                </div>
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">₹${product.price.toLocaleString('en-IN')}</div>
                <div class="product-actions">
                    <button class="btn-like"><i class="fa-regular fa-heart"></i></button>
                    <button class="btn-details" onclick="addToCart(event, {id: ${product.id}, name: '${product.name.replace(/'/g, "\\'")}', price: ${product.price}, image: '${product.image}', category: '${product.category}'})">Add to Cart <i class="fa-solid fa-cart-plus"></i></button>
                </div>
            `;
            
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error:', error);
        container.innerHTML = '<p style="color: #ef4444; padding: 1rem; background: #fee2e2; border-radius: 0.5rem;">Failed to load products. Make sure the Flask backend is running on port 5000.</p>';
    }
}
