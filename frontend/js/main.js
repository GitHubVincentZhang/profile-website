// Portfolio data
const portfolioData = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "A full-stack e-commerce platform built with React and Node.js. Features include user authentication, product management, and payment integration.",
        image: "🛒",
        technologies: ["React", "Node.js", "MongoDB", "Stripe"],
        liveUrl: "#",
        githubUrl: "#"
    },
    {
        id: 2,
        title: "Task Management App",
        description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
        image: "📋",
        technologies: ["Vue.js", "Express.js", "Socket.io", "PostgreSQL"],
        liveUrl: "#",
        githubUrl: "#"
    },
    {
        id: 3,
        title: "Weather Dashboard",
        description: "A responsive weather dashboard that displays current weather conditions and forecasts using multiple weather APIs.",
        image: "🌤️",
        technologies: ["JavaScript", "HTML5", "CSS3", "Weather API"],
        liveUrl: "#",
        githubUrl: "#"
    },
    {
        id: 4,
        title: "Blog Platform",
        description: "A modern blog platform with markdown support, user authentication, and admin dashboard for content management.",
        image: "📝",
        technologies: ["React", "Node.js", "MongoDB", "Markdown"],
        liveUrl: "#",
        githubUrl: "#"
    },
    {
        id: 5,
        title: "Portfolio Website",
        description: "A responsive portfolio website showcasing projects and skills with modern design and smooth animations.",
        image: "💼",
        technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
        liveUrl: "#",
        githubUrl: "#"
    },
    {
        id: 6,
        title: "Chat Application",
        description: "Real-time chat application with user authentication, message history, and file sharing capabilities.",
        image: "💬",
        technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
        liveUrl: "#",
        githubUrl: "#"
    }
];

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const portfolioGrid = document.getElementById('portfolio-grid');
const contactForm = document.getElementById('contact-form');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Load Portfolio Items
async function loadPortfolio() {
    if (!portfolioGrid) {
        return;
    }
    portfolioGrid.innerHTML = '';
    const items = await getPortfolioItems();
    const list = Array.isArray(items) ? items : portfolioData;
    
    list.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        portfolioItem.innerHTML = `
            <div class="portfolio-image">
                ${item.image}
            </div>
            <div class="portfolio-content">
                <h3 class="portfolio-title">${item.title}</h3>
                <p class="portfolio-description">${item.description}</p>
                <div class="portfolio-links">
                    <a href="${item.liveUrl}" target="_blank">Live Demo</a>
                    <a href="${item.githubUrl}" target="_blank">GitHub</a>
                </div>
            </div>
        `;
        portfolioGrid.appendChild(portfolioItem);
    });
}

// Contact Form Handling
if (contactForm) {
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const contactData = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };
    
    try {
        const result = await sendContactMessage(contactData);
        const successMessage = (result && result.message) || 'Message sent successfully!';
        showNotification(successMessage, 'success');
        
        // Reset form
        contactForm.reset();
        
    } catch (error) {
        console.error('Error sending message:', error);
        const errorMessage = error?.message || 'Error sending message. Please try again.';
        showNotification(errorMessage, 'error');
    }
});
}

// Notification System
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Set background color based on type
    if (type === 'success') {
        notification.style.backgroundColor = '#10b981';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#ef4444';
    } else {
        notification.style.backgroundColor = '#3b82f6';
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    // Load portfolio
    loadPortfolio();
    
    // Add animation classes to elements
    const animateElements = document.querySelectorAll('.skill-category, .portfolio-item, .about-stats .stat, .experience-item, .education-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Skills animation on hover
document.addEventListener('DOMContentLoaded', () => {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateX(10px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateX(0) scale(1)';
        });
    });
});

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 150);
    }
});

// Backend API functions (for future integration)
const API_BASE_URL = 'http://localhost:3001/api';

async function sendContactMessage(contactData) {
    try {
        const response = await fetch(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(contactData)
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

async function getPortfolioItems() {
    try {
        const response = await fetch(`${API_BASE_URL}/portfolio`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const json = await response.json();
        if (json && json.success && Array.isArray(json.data)) {
            return json.data;
        }
        return portfolioData;
    } catch (error) {
        console.error('Error:', error);
        // Return default portfolio data if API fails
        return portfolioData;
    }
}

// Export functions for potential use in other modules
window.profileWebsite = {
    sendContactMessage,
    getPortfolioItems,
    showNotification,
    loadPortfolio
}; 