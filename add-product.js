const API_URL = 'http://127.0.0.1:5000';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('add-product-form');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Reset errors
        document.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');
        document.getElementById('success-msg').style.display = 'none';
        
        // Get values
        const name = document.getElementById('name').value.trim();
        const category = document.getElementById('category').value;
        const price = document.getElementById('price').value;
        const image = document.getElementById('image').value.trim();
        const description = document.getElementById('description').value.trim();
        
        let isValid = true;
        
        // Simple Validation
        if (!name) {
            document.getElementById('name-error').style.display = 'block';
            isValid = false;
        }
        if (!category) {
            document.getElementById('category-error').style.display = 'block';
            isValid = false;
        }
        if (!price || price <= 0) {
            document.getElementById('price-error').style.display = 'block';
            isValid = false;
        }
        
        if (!isValid) return;
        
        const productData = {
            name,
            category,
            price: parseFloat(price),
            image,
            description
        };
        
        try {
            const response = await fetch(`${API_URL}/add-product`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(productData)
            });
            
            const result = await response.json();
            
            if (response.ok) {
                // Show success
                document.getElementById('success-msg').style.display = 'block';
                form.reset();
                
                // Hide success message after 3 seconds
                setTimeout(() => {
                    document.getElementById('success-msg').style.display = 'none';
                }, 3000);
            } else {
                alert(result.error || 'Failed to add product');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred. Make sure the Flask backend is running on port 5000.');
        }
    });
});
