// ========================================
// INITIALIZATION & SETUP
// ========================================

// DOM Elements
const preloader = document.getElementById('preloader');
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const themeToggle = document.getElementById('themeToggle');
const contactForm = document.getElementById('contactForm');
const projectsGrid = document.getElementById('projectsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectModal = document.getElementById('projectModal');
const whatsappButton = document.getElementById('whatsappButton');
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotSuggestions = document.getElementById('chatbotSuggestions');
const backToTop = document.getElementById('backToTop');
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
const scrollIndicator = document.getElementById('scrollIndicator');
const prevTestimonial = document.getElementById('prevTestimonial');
const nextTestimonial = document.getElementById('nextTestimonial');

// State
let currentTestimonialIndex = 0;
let chatHistory = [];
let isDarkMode = true;

// ========================================
// PRELOADER
// ========================================

window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 2400);
});

// ========================================
// PARTICLES EFFECT
// ========================================

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = window.innerWidth > 768 ? 30 : 15;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// ========================================
// CUSTOM CURSOR
// ========================================

let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursor.classList.contains('active')) {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    }

    if (cursorFollower.classList.contains('active')) {
        setTimeout(() => {
            cursorFollower.style.left = (mouseX - 25) + 'px';
            cursorFollower.style.top = (mouseY - 25) + 'px';
        }, 50);
    }
});

// Enable custom cursor on interactive elements
document.addEventListener('mouseenter', (e) => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (!isMobile) {
        cursor.classList.add('active');
        cursorFollower.classList.add('active');
    }
});

// ========================================
// TYPEWRITER EFFECT
// ========================================

const typewriterElement = document.querySelector('.typewriter');
const phrases = ['Frontend Developer', 'UI/UX Enthusiast', 'Creative Coder', 'Problem Solver', 'Web Developer'];
let currentPhrase = 0;
let currentChar = 0;
let isDeleting = false;

function typewriter() {
    const phrase = phrases[currentPhrase];
    
    if (isDeleting) {
        currentChar--;
    } else {
        currentChar++;
    }

    typewriterElement.textContent = phrase.substring(0, currentChar);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && currentChar === phrase.length) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && currentChar === 0) {
        isDeleting = false;
        currentPhrase = (currentPhrase + 1) % phrases.length;
        speed = 500;
    }

    setTimeout(typewriter, speed);
}

typewriter();

// ========================================
// DARK/LIGHT MODE TOGGLE
// ========================================

// Set initial theme from localStorage
const savedTheme = localStorage.getItem('theme') || 'dark-mode';
document.body.classList.add(savedTheme);
isDarkMode = savedTheme === 'dark-mode';
updateThemeIcon();

themeToggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    
    if (isDarkMode) {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        localStorage.setItem('theme', 'light-mode');
    }
    
    updateThemeIcon();
});

function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (isDarkMode) {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    } else {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}

// ========================================
// NAVIGATION BAR
// ========================================

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    updateActiveNavLink();
});

// Update active nav link based on scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.skill-item, .service-card, .project-card, .timeline-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========================================
// COUNTER ANIMATION FOR FACTS
// ========================================

function animateCounters() {
    const factCards = document.querySelectorAll('.fact-number');
    
    factCards.forEach(card => {
        const target = parseInt(card.getAttribute('data-target'));
        let current = 0;
        const increment = target / 30;

        const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
                card.textContent = target;
                clearInterval(counter);
            } else {
                card.textContent = Math.floor(current);
            }
        }, 50);
    });
}

// Trigger counter animation on scroll
const aboutSection = document.getElementById('about');
const counterObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        animateCounters();
        counterObserver.unobserve(aboutSection);
    }
}, { threshold: 0.5 });

if (aboutSection) {
    counterObserver.observe(aboutSection);
}

// ========================================
// PROJECT FILTERING
// ========================================

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Filter projects
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ========================================
// PROJECT MODAL
// ========================================

function openProjectModal(event) {
    event.preventDefault();
    const projectCard = event.target.closest('.project-card');
    const projectTitle = projectCard.querySelector('.project-info h3').textContent;
    const projectDesc = projectCard.querySelector('.project-info p').textContent;
    const projectImage = projectCard.querySelector('.project-image img').src;
    const projectTags = Array.from(projectCard.querySelectorAll('.tag')).map(tag => tag.textContent);

    document.getElementById('modalTitle').textContent = projectTitle;
    document.getElementById('modalDescription').textContent = projectDesc;
    document.getElementById('modalImage').src = projectImage;
    
    const modalTagsContainer = document.getElementById('modalTags');
    modalTagsContainer.innerHTML = projectTags.map(tag => `<span class="tag">${tag}</span>`).join('');

    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

document.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        closeProjectModal();
    }
});

// ========================================
// TESTIMONIALS CAROUSEL
// ========================================

function updateTestimonialCarousel() {
    const container = document.querySelector('.testimonials-container');
    const cardWidth = container.querySelector('.testimonial-card').offsetWidth;
    container.scrollLeft = currentTestimonialIndex * (cardWidth + 2);

    updateTestimonialDots();
}

function updateTestimonialDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentTestimonialIndex);
    });
}

function initTestimonialDots() {
    const dotsContainer = document.getElementById('testimonialDots');
    const cardCount = document.querySelectorAll('.testimonial-card').length;
    
    for (let i = 0; i < cardCount; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => {
            currentTestimonialIndex = i;
            updateTestimonialCarousel();
        });
        dotsContainer.appendChild(dot);
    }
}

if (prevTestimonial && nextTestimonial) {
    prevTestimonial.addEventListener('click', () => {
        const total = document.querySelectorAll('.testimonial-card').length;
        currentTestimonialIndex = (currentTestimonialIndex - 1 + total) % total;
        updateTestimonialCarousel();
    });

    nextTestimonial.addEventListener('click', () => {
        const total = document.querySelectorAll('.testimonial-card').length;
        currentTestimonialIndex = (currentTestimonialIndex + 1) % total;
        updateTestimonialCarousel();
    });

    initTestimonialDots();
}

// Auto rotate testimonials
setInterval(() => {
    const total = document.querySelectorAll('.testimonial-card').length;
    currentTestimonialIndex = (currentTestimonialIndex + 1) % total;
    updateTestimonialCarousel();
}, 6000);

// ========================================
// CONTACT FORM
// ========================================

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const formMessage = document.getElementById('formMessage');

    // Validation
    if (!name || !email || !subject || !message) {
        showFormMessage('Please fill in all fields', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showFormMessage('Please enter a valid email address', 'error');
        return;
    }

    // Simulate form submission (in real app, this would send to a server)
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    setTimeout(() => {
        // Success message
        showFormMessage('Message sent successfully! I\'ll get back to you soon. 🎉', 'success');

        // Reset form
        contactForm.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;

        // Clear message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }, 1500);
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
}

// ========================================
// WHATSAPP FLOATING BUTTON
// ========================================

// Show WhatsApp button after 3 seconds
setTimeout(() => {
    whatsappButton.classList.add('active');
}, 3000);

// ========================================
// AI CHATBOT ASSISTANT
// ========================================

// Bot responses database
const botResponses = {
    hello: [
        "Hi there! 👋 How can I help you today?",
        "Hey! Great to see you here. What would you like to know?",
        "Hello! Welcome! Feel free to ask me anything about my skills, projects, or services."
    ],
    about: [
        "I'm a passionate frontend developer with 5+ years of experience in creating beautiful and responsive web applications. I specialize in modern JavaScript frameworks and love building great user experiences.",
        "I'm a full-stack developer focused on frontend technologies. I love designing and building web applications that are both beautiful and functional.",
        "Hey! I'm Your Name, a creative frontend developer who loves crafting amazing digital experiences. I work with the latest technologies and design trends."
    ],
    skills: [
        "My main skills include:\n• Frontend: HTML5, CSS3, JavaScript, React, Vue, Angular, TypeScript\n• Styling: Tailwind CSS, Bootstrap, SASS\n• Tools: Git, GitHub, VS Code, Figma, npm, Webpack\n• Specialties: Responsive Design, Performance Optimization, SEO, REST APIs",
        "I'm proficient in all modern frontend technologies including React, Vue, Angular, and TypeScript. I also have strong skills in UI/UX design, responsive web design, and web performance optimization.",
        "Check out the Skills section above to see my detailed skill set with proficiency levels!"
    ],
    projects: [
        "I've worked on various projects including e-commerce platforms, SaaS applications, mobile app designs, creative portfolios, and more. You can check out my portfolio section to see detailed case studies and live demos!",
        "Browse the Portfolio section to see my latest projects. Each project includes live links and source code on GitHub.",
        "I've completed 50+ projects ranging from landing pages to full-stack web applications. Click on any project card to see more details!"
    ],
    services: [
        "I offer the following services:\n• Web Development (responsive, modern apps)\n• UI/UX Design\n• Performance Optimization\n• Responsive Design\n• Maintenance & Support\n• Website Optimization",
        "My services include web development, responsive design, UI/UX consulting, and performance optimization. I can help bring your vision to life!",
        "Whether you need a new website, app redesign, or performance improvements, I can help! Check the Services section for more details."
    ],
    contact: [
        "You can reach me through:\n📧 Email: hello@example.com\n📱 Phone: +1 (234) 567-890\n💬 Or fill out the contact form below!\n📍 Location: San Francisco, CA",
        "Feel free to contact me! My email is hello@example.com or you can use the contact form on this page.",
        "The best way to reach me is through the contact form at the bottom of the page, or you can email me at hello@example.com"
    ],
    experience: [
        "I have 5+ years of professional experience working as a Frontend Developer and Senior Developer at various tech companies. I've worked on projects ranging from startups to enterprises, delivering high-quality solutions.",
        "My experience includes 5 years as a frontend developer, 2 years as a senior developer, and I've completed 50+ projects for diverse clients.",
        "Check out the Experience & Education section above to see my complete timeline of roles, companies, and education!"
    ],
    freelance: [
        "Yes! I'm available for freelance projects! I take on select projects that align with my interests and expertise. Feel free to reach out to discuss your project.",
        "Absolutely! I love working on freelance projects. Send me the details of your project and let's discuss!",
        "Yes, I'm available for freelance work! Contact me to discuss your project requirements."
    ],
    rates: [
        "My rates depend on the project scope and complexity. I offer competitive pricing based on:\n• Project complexity\n• Timeline\n• Deliverables\n• Team requirements\n\nFeel free to contact me for a custom quote!",
        "Rates vary depending on the project. I'd be happy to discuss pricing details once we understand your project needs.",
        "I offer flexible pricing based on project requirements. Let's discuss your project for a custom estimate!"
    ],
    technologies: [
        "I work with modern technologies including React, Vue, Angular, TypeScript, Node.js, Firebase, MongoDB, and many more. I stay updated with the latest trends and tools!",
        "My tech stack includes: React, Vue, Angular, TypeScript, Tailwind CSS, Bootstrap, SASS, Git, GitHub, VS Code, Figma, and various APIs and databases.",
        "I specialize in modern JavaScript frameworks, CSS preprocessors, and development tools. Always learning new technologies!"
    ],
    download: [
        "You can download my resume from the About section. Click the 'Download Resume' button to get my CV!",
        "My resume is available in the About section. Feel free to download it to learn more about my experience and skills!",
        "Check the About section where you can download my complete resume and CV."
    ],
    thanks: [
        "You're welcome! Let me know if you have any other questions. 😊",
        "Happy to help! Feel free to ask if you need anything else.",
        "No problem! Anything else I can help you with?"
    ],
    goodbye: [
        "Thanks for visiting! Feel free to reach out anytime. Goodbye! 👋",
        "See you soon! Don't hesitate to contact me if you have any questions.",
        "Catch you later! Looking forward to working with you!"
    ]
};

// Keywords mapping
const keywordMap = {
    hello: ['hi', 'hello', 'hey', 'greetings', 'hola'],
    about: ['about', 'who are you', 'introduce yourself', 'tell me about yourself'],
    skills: ['skills', 'expertise', 'what can you do', 'proficiency', 'languages', 'technologies'],
    projects: ['projects', 'portfolio', 'work', 'case study', 'show me'],
    services: ['services', 'offer', 'help', 'packages'],
    contact: ['contact', 'email', 'phone', 'reach', 'how to contact'],
    experience: ['experience', 'background', 'work experience', 'education', 'timeline'],
    freelance: ['freelance', 'available', 'hire', 'availability', 'open for'],
    rates: ['rates', 'pricing', 'cost', 'price', 'how much'],
    technologies: ['technologies', 'tech stack', 'what tools', 'frameworks'],
    download: ['download', 'resume', 'cv', 'document'],
    thanks: ['thanks', 'thank you', 'appreciate', 'thanks!'],
    goodbye: ['bye', 'goodbye', 'see you', 'later', 'farewell']
};

function getRandomResponse(category) {
    const responses = botResponses[category] || ["I'm not sure about that. Feel free to contact me directly!"];
    return responses[Math.floor(Math.random() * responses.length)];
}

function findCategory(text) {
    const lowerText = text.toLowerCase();
    
    for (const [category, keywords] of Object.entries(keywordMap)) {
        for (const keyword of keywords) {
            if (lowerText.includes(keyword)) {
                return category;
            }
        }
    }
    
    return 'hello';
}

function addMessage(text, isBot = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isBot ? 'bot-message' : 'user-message'}`;
    
    if (isBot) {
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>${text}</p>
            </div>
            <span class="message-time">just now</span>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${text}</p>
            </div>
            <span class="message-time">just now</span>
        `;
    }
    
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function sendChatMessage(text = null) {
    const messageText = text || chatbotInput.value.trim();
    
    if (!messageText) return;

    // Add user message
    addMessage(messageText, false);
    chatHistory.push({ user: messageText, bot: null });

    // Clear input
    chatbotInput.value = '';

    // Hide suggestions
    chatbotSuggestions.style.display = 'none';

    // Show typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message';
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    chatbotMessages.appendChild(typingDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    // Get bot response
    setTimeout(() => {
        typingDiv.remove();
        
        const category = findCategory(messageText);
        const response = getRandomResponse(category);
        
        addMessage(response, true);
        chatHistory[chatHistory.length - 1].bot = response;

        // Show suggestions again after some time
        if (chatbotMessages.children.length > 3) {
            // Keep suggestions hidden for better UX
        }
    }, 800);
}

// Chatbot events
chatbotToggle.addEventListener('click', () => {
    chatbotWindow.classList.toggle('active');
    
    // Show notification badge if first time
    const badge = chatbotToggle.querySelector('.notification-badge');
    if (badge) {
        badge.style.display = 'none';
    }
});

chatbotClose.addEventListener('click', () => {
    chatbotWindow.classList.remove('active');
});

chatbotSend.addEventListener('click', () => {
    sendChatMessage();
});

chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendChatMessage();
    }
});

// Greeting message on chat open
const initialChatbotToggle = chatbotToggle;
let chatInitialized = false;

// ========================================
// BACK TO TOP BUTTON
// ========================================

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('active');
    } else {
        backToTop.classList.remove('active');
    }
});

backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========================================
// SCROLL INDICATOR
// ========================================

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
    } else {
        scrollIndicator.style.opacity = '1';
        scrollIndicator.style.pointerEvents = 'auto';
    }
});

// ========================================
// FOOTER YEAR
// ========================================

document.getElementById('year').textContent = new Date().getFullYear();

// ========================================
// SMOOTH SCROLL
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ========================================
// EASTER EGG - KONAMI CODE
// ========================================

const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        
        if (konamiIndex === konamiCode.length) {
            triggerEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function triggerEasterEgg() {
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #64ffda 0%, #8dffff 100%);
        color: #0a192f;
        padding: 2rem;
        border-radius: 12px;
        font-size: 1.5rem;
        font-weight: bold;
        z-index: 10001;
        text-align: center;
        box-shadow: 0 20px 60px rgba(100, 255, 218, 0.5);
        animation: bounce 0.6s ease-in-out;
    `;
    message.textContent = '🎉 Amazing! You found the easter egg! Keep building awesome things! 🚀';
    
    document.body.appendChild(message);
    
    // Add confetti animation
    createConfetti();
    
    setTimeout(() => {
        message.remove();
    }, 3000);
}

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${['#64ffda', '#8dffff', '#0a192f', '#1d3557'][Math.floor(Math.random() * 4)]};
            left: ${Math.random() * 100}%;
            top: -10px;
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            animation: confettiFall ${2 + Math.random() * 1}s linear forwards;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

// Add confetti animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// RESPONSIVE NAVIGATION ADJUST
// ========================================

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ========================================
// ADD STARS TO BACKGROUND
// ========================================

function createStars() {
    const starsContainer = document.querySelector('.stars');
    if (!starsContainer) return;

    const starCount = window.innerWidth > 768 ? 100 : 50;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

createStars();

// ========================================
// LAZY LOADING IMAGES
// ========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Debounce function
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

// Use debounced scroll handler
const debouncedScroll = debounce(() => {
    updateActiveNavLink();
}, 100);

window.addEventListener('scroll', debouncedScroll);

// ========================================
// ACCESSIBILITY IMPROVEMENTS
// ========================================

// Skip to main content link
const skipLink = document.createElement('a');
skipLink.href = '#home';
skipLink.textContent = 'Skip to main content';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: var(--accent);
    color: var(--primary);
    padding: 8px;
    z-index: 100;
`;
skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});
skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});
document.body.insertBefore(skipLink, document.body.firstChild);

console.log('✨ Portfolio website loaded successfully! Built with ❤️ for modern frontend development.');
