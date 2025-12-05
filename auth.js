/**
 * Auth and Data Management for Static Version
 * Uses localStorage to simulate a database.
 */

const STORAGE_KEYS = {
    USERS: 'music_app_users',
    CURRENT_USER: 'music_app_current_user',
    REVIEWS: 'music_app_reviews'
};

const Auth = {
    // Register a new user
    register: (username, email, password) => {
        const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
        
        // Check if exists
        if (users.find(u => u.username === username || u.email === email)) {
            return { success: false, message: 'Username or Email already exists.' };
        }

        const newUser = {
            id: Date.now(), // Simple ID generation
            username,
            email,
            password // In a real app, never store plain passwords!
        };

        users.push(newUser);
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
        return { success: true };
    },

    // Login user
    login: (username, password) => {
        const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
            // Store session
            localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
            return { success: true };
        }
        return { success: false, message: 'Invalid username or password.' };
    },

    // Logout user
    logout: () => {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        window.location.href = 'index.html';
    },

    // Get current logged in user
    getCurrentUser: () => {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER));
    },

    // Check if logged in (redirect if not)
    requireAuth: () => {
        if (!Auth.getCurrentUser()) {
            window.location.href = 'login.html';
        }
    }
};

const Data = {
    // Add a review
    addReview: (reviewData) => {
        const user = Auth.getCurrentUser();
        if (!user) return { success: false, message: 'Must be logged in.' };

        const reviews = JSON.parse(localStorage.getItem(STORAGE_KEYS.REVIEWS) || '[]');
        
        const newReview = {
            id: Date.now(),
            userId: user.id,
            username: user.username,
            ...reviewData,
            createdAt: new Date().toISOString()
        };

        reviews.unshift(newReview); // Add to top
        localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
        return { success: true };
    },

    // Get all reviews
    getReviews: () => {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.REVIEWS) || '[]');
    }
};

// UI Helpers
const UI = {
    updateNav: () => {
        const user = Auth.getCurrentUser();
        const navList = document.querySelector('nav ul');
        if (!navList) return;

        if (user) {
            navList.innerHTML = `
                <li><a href="index.html">Home</a></li>
                <li><a href="add_review.html">Add Review</a></li>
                <li><a href="reviews.html">Reviews</a></li>
                <li><a href="#" onclick="Auth.logout()">Logout (${user.username})</a></li>
                <li><a href="about.html">About Us</a></li>
            `;
        } else {
            navList.innerHTML = `
                <li><a href="index.html">Home</a></li>
                <li><a href="login.html">Login</a></li>
                <li><a href="register.html">Register</a></li>
                <li><a href="reviews.html">Reviews</a></li>
                <li><a href="about.html">About Us</a></li>
            `;
        }
    }
};
