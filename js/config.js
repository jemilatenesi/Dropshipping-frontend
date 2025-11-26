// API Configuration
const API_BASE_URL = 'https://localhost:7280/api';

const API_ENDPOINTS = {
    products: `${API_BASE_URL}/products`,
    orders: `${API_BASE_URL}/orders`,
    customers: `${API_BASE_URL}/customers`,
    suppliers: `${API_BASE_URL}/suppliers`
};

// Helper function for API calls
async function apiCall(url, options = {}) {
    try {
        const response = await fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            }
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'API request failed');
        }

        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Local Storage Helper
const Storage = {
    getCart: () => JSON.parse(localStorage.getItem('cart') || '[]'),
    setCart: (cart) => localStorage.setItem('cart', JSON.stringify(cart)),
    clearCart: () => localStorage.removeItem('cart'),
    getCustomer: () => JSON.parse(localStorage.getItem('customer') || 'null'),
    setCustomer: (customer) => localStorage.setItem('customer', JSON.stringify(customer)),
    clearCustomer: () => localStorage.removeItem('customer')
};

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Format date
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}