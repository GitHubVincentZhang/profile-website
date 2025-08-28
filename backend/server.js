const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sample data (in a real app, this would come from a database)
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

const skillsData = {
    frontend: ["JavaScript (ES6+)", "React.js", "HTML5 & CSS3", "SASS/SCSS", "Responsive Design"],
    backend: ["Node.js", "Express.js", "MongoDB", "RESTful APIs", "Authentication"],
    tools: ["Git & GitHub", "Docker", "AWS", "Agile/Scrum", "Testing"]
};

const profileData = {
    name: "Vincent Zhang",
    title: "Full Stack Developer",
    email: "vincent@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    about: "I'm a passionate full-stack developer with expertise in modern web technologies. I love creating user-friendly applications that solve real-world problems.",
    experience: "3+ years",
    projects: "50+",
    satisfaction: "100%"
};

// API Routes

// Get profile information
app.get('/api/profile', (req, res) => {
    try {
        res.json({
            success: true,
            data: profileData
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching profile data',
            error: error.message
        });
    }
});

// Get portfolio items
app.get('/api/portfolio', (req, res) => {
    try {
        res.json({
            success: true,
            data: portfolioData
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching portfolio data',
            error: error.message
        });
    }
});

// Get skills
app.get('/api/skills', (req, res) => {
    try {
        res.json({
            success: true,
            data: skillsData
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching skills data',
            error: error.message
        });
    }
});

// Handle contact form submission
app.post('/api/contact', (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        
        // Validate required fields
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }
        
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address'
            });
        }
        
        // In a real application, you would:
        // 1. Save to database
        // 2. Send email notification
        // 3. Log the contact request
        
        console.log('Contact form submission:', {
            name,
            email,
            subject,
            message,
            timestamp: new Date().toISOString()
        });
        
        // Simulate processing time
        setTimeout(() => {
            res.json({
                success: true,
                message: 'Message sent successfully!',
                data: {
                    id: Date.now(),
                    name,
                    email,
                    subject,
                    message,
                    timestamp: new Date().toISOString()
                }
            });
        }, 1000);
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error processing contact form',
            error: error.message
        });
    }
});

// Get blog posts (placeholder for future feature)
app.get('/api/blog', (req, res) => {
    try {
        const blogPosts = [
            {
                id: 1,
                title: "Getting Started with Modern JavaScript",
                excerpt: "Learn the fundamentals of modern JavaScript and ES6+ features...",
                content: "Full blog post content would go here...",
                author: "Vincent Zhang",
                date: "2024-01-15",
                tags: ["JavaScript", "ES6", "Web Development"]
            },
            {
                id: 2,
                title: "Building RESTful APIs with Node.js",
                excerpt: "A comprehensive guide to building scalable REST APIs...",
                content: "Full blog post content would go here...",
                author: "Vincent Zhang",
                date: "2024-01-10",
                tags: ["Node.js", "API", "Backend"]
            }
        ];
        
        res.json({
            success: true,
            data: blogPosts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching blog posts',
            error: error.message
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
    });
});

// 404 handler - simplified
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📡 API available at http://localhost:${PORT}/api`);
    console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app; 