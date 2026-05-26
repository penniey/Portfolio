// ===== PORTFOLIO DATA & RENDERING =====

// Skills Data with Categories
const skillsData = [
    // Primary Skills (appear in all categories)
    { id: 1, name: 'C#', categories: ['game', 'software'], primary: true },
    { id: 2, name: 'JavaScript', categories: ['cloud', 'software'], primary: true },
    { id: 3, name: 'TypeScript', categories: ['cloud', 'software'], primary: true },
    { id: 4, name: 'Python', categories: ['software'], primary: false },
    { id: 5, name: 'Dart', categories: ['software'], primary: false },
    
    // Game Development
    { id: 6, name: 'Unity', categories: ['game'], primary: false },
    { id: 7, name: 'P4V', categories: ['game'], primary: false },
    { id: 8, name: 'ECS - Unity', categories: ['game'], primary: false },
    
    // Cloud Development
    { id: 9, name: 'Snowflake', categories: ['cloud'], primary: false },
    { id: 10, name: 'AWS', categories: ['cloud'], primary: false },
    { id: 11, name: 'Azure', categories: ['cloud'], primary: false },
    { id: 12, name: 'Node.js', categories: ['cloud'], primary: false },
    { id: 13, name: 'Firebase', categories: ['cloud'], primary: false },
    { id: 14, name: 'ECS - AWS', categories: ['cloud'], primary: false },
    { id: 15, name: 'CloudFront', categories: ['cloud'], primary: false },
    { id: 16, name: 'Django', categories: ['cloud'], primary: false },
    
    // Software Development
    { id: 17, name: 'Flutter', categories: ['software'], primary: false },
    { id: 18, name: 'Hive', categories: ['software'], primary: false },
    { id: 19, name: 'Git', categories: ['software'], primary: false },
    { id: 20, name: 'tkinter', categories: ['software'], primary: false },
    { id: 21, name: 'FFmpeg', categories: ['software'], primary: false },
    { id: 22, name: 'WebExtension API', categories: ['software'], primary: false },
    { id: 23, name: 'CI/CD', categories: ['software'], primary: false }
];

// Projects Data
const projectsData = [
    {
        id: 1,
        title: 'Glorious Golf',
        type: 'Game Dev',
        status: 'published',
        statusLabel: 'Published',
        description: 'A fully-featured physics-based golf game published on Steam. Features realistic physics simulation, multiple controller support, Steam achievements, and polished mechanics. Solved performance issues with LOD groups and memory leak debugging.',
        technologies: ['C#', 'Unity', 'P4V', 'Steam API'],
        links: [
            { type: 'steam', url: 'https://store.steampowered.com/app/3757360/Glorious_Golf/', label: 'Steam' }
        ]
    },
    {
        id: 2,
        title: 'ECS Navigation & Attack',
        type: 'Game Dev',
        status: 'opensource',
        statusLabel: 'Open Source',
        description: 'High-performance AI framework using Entity-Component-System architecture. Handles 10 000+ entities at 60+ FPS with pathfinding and attack behaviors. Implements slope detection and modular enemy attack systems for an FPS Roguelike.',
        technologies: ['C#', 'Unity', 'ECS', 'Multithreading'],
        links: [
            { type: 'github', url: 'https://github.com/penniey/ECS-System', label: 'GitHub' }
        ]
    },
    {
        id: 4,
        title: 'YT DDL Wrapper',
        type: 'Software',
        status: 'tool',
        statusLabel: 'Tool',
        description: 'Python desktop app with tkinter GUI for yt-dlp. Features modern dark UI, real-time progress tracking, multiple format options, automatic dependency management, and audio conversion via FFmpeg integration.',
        technologies: ['Python', 'tkinter', 'yt-dlp', 'FFmpeg'],
        links: [
            { type: 'github', url: 'https://github.com/penniey/youtube-downloader-gui', label: 'GitHub' }
        ]
    },
    {
        id: 7,
        title: 'Mage Roguelike',
        type: 'Game Dev',
        status: 'school',
        statusLabel: 'School Project',
        description: 'Collaborative one-month game jam with 3 designers and 3 artists. Features magic-based combat with distinct elemental weapons, procedural generation, and cyberpunk atmosphere with custom lighting systems.',
        technologies: ['C#', 'Unity', 'P4V', 'Lighting'],
        links: [
            {type: 'github', url: 'https://github.com/penniey/MageCore', label: 'GitHub' }
        ]
    },
    {
        id: 6,
        title: 'AWS Website',
        type: 'Web Dev',
        status: 'live',
        statusLabel: 'Live',
        description: 'Self-made portfolio with React, TypeScript, and AWS infrastructure. Features S3 hosting, CloudFront CDN, and responsive design. First major web project after learning HTML/CSS/React.',
        technologies: ['AWS', 'React', 'TypeScript', 'Vite'],
        links: [
            { type: 'live', url: 'https://penniey.com/', label: 'Live Site' }
        ]
    },
    {
        id: 8,
        title: 'Unity Categorization Tool',
        type: 'Tool',
        status: 'utility',
        statusLabel: 'Utility',
        description: 'Developer utility for Unity Editor workflow optimization. Provides automated categorization, custom sorting rules, and batch object manipulation. Inspired by professional game development tools like Odin.',
        technologies: ['Unity', 'C#', 'Editor Scripting'],
        links: [
            { type: 'private', url: '#', label: 'Private' }
        ]
    },
    {
        id: 3,
        title: 'Track Life',
        type: 'Mobile',
        status: 'published',
        statusLabel: 'Published',
        description: 'Fitness database and workout logger for Android. Features 1 000 exercise database, local Hive storage for privacy, and Firebase integration for cloud backup. Built with Flutter using GoRouter and RiverPod.',
        technologies: ['Flutter', 'Dart', 'Hive', 'Firebase'],
        links: [
            { type: 'store', url: 'https://play.google.com/store/apps/details?id=com.trackinglife.app', label: 'Play Store' }
        ]
    },
    {
        id: 5,
        title: 'WEBP Converter',
        type: 'Extension',
        status: 'utility',
        statusLabel: 'Utility',
        description: 'Firefox extension for instant WEBP to JPG/PNG conversion. One-click conversion directly from browser context menu. Streamlines workflow for content creators and designers.',
        technologies: ['JavaScript', 'WebExtension API', 'HTML/CSS'],
        links: [
            { type: 'firefox', url: 'https://github.com/penniey/webp-converter', label: 'Firefox Add-ons' }
        ]
    }
];

// Experience Data
const experienceData = [
    {
        id: 1,
        company: 'VetFamily',
        role: 'Backend Developer',
        startDate: 'May 2026',
        endDate: 'Present',
        location: 'Stockholm, Sweden',
        description: 'Currently working as a Backend Developer on the VetFamily members portal. Responsible for data integration for all VetFamily users across all countries.',
        technologies: ['Django', 'Snowflake', 'Python', 'PostgreSQL']
    }
];

// SVG Icons for links
const icons = {
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
    steam: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15,3 21,3 21,9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
    live: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15,3 21,3 21,9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
    store: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15,3 21,3 21,9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
    firefox: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15,3 21,3 21,9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
    private: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`
};

// Current filter state
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
    // Render initial content
    renderSkills();
    renderExperience();
    renderProjects();

    // Initialize entrance animations
    initEntranceAnimations();

    // Initialize skill filters
    initSkillFilters();

    // Initialize project card tilt effect
    initProjectTilt();

    // Initialize smooth scrolling for projects
    initSmoothScroll();
});

// ===== RENDER FUNCTIONS =====

function renderSkills() {
    const container = document.getElementById('skills-grid');
    if (!container) return;

    container.innerHTML = skillsData.map(skill => {
        // Always use first category color (even for multi-category skills)
        const categoryClass = `cat-${skill.categories[0]}`;

        return `
            <div class="skill-item ${categoryClass} ${skill.primary ? 'primary' : ''}" data-categories="${skill.categories.join(' ')}" data-id="${skill.id}">
                <span class="skill-name">${skill.name}</span>
            </div>
        `;
    }).join('');
}

function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;
    
    // Sort projects by ID (you can change this order by reordering the array)
    const sortedProjects = [...projectsData].sort((a, b) => a.id - b.id);
    
    container.innerHTML = sortedProjects.map(project => {
        const techTags = project.technologies.map(tech => 
            `<span class="tech-tag">${tech}</span>`
        ).join('');
        
        const projectLinks = project.links.map(link => {
            const icon = icons[link.type] || icons.live;
            const isDisabled = link.type === 'private' ? 'disabled' : '';
            return `
                <a href="${link.url}" class="project-link ${isDisabled}" target="_blank" rel="noopener">
                    ${icon}
                    ${link.label}
                </a>
            `;
        }).join('');
        
        return `
            <article class="project-card" data-project-id="${project.id}">
                <div class="project-header">
                    <div class="project-meta">
                        <span class="project-type">${project.type}</span>
                        <span class="project-status ${project.status}">${project.statusLabel}</span>
                    </div>
                    <h3 class="project-title">${project.title}</h3>
                </div>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${techTags}
                </div>
                <div class="project-links">
                    ${projectLinks}
                </div>
            </article>
        `;
    }).join('');
}

function renderExperience() {
    const container = document.getElementById('experience-container');
    if (!container) return;

    container.innerHTML = experienceData.map(exp => {
        const techTags = exp.technologies.map(tech => 
            `<span class="tech-tag">${tech}</span>`
        ).join('');

        return `
            <article class="experience-card">
                <div class="experience-header">
                    <span class="experience-date">${exp.startDate} — ${exp.endDate}</span>
                    <h3 class="experience-company">${exp.company}</h3>
                    <p class="experience-role">${exp.role} · ${exp.location}</p>
                </div>
                <p class="experience-description">${exp.description}</p>
                <div class="project-tech">
                    ${techTags}
                </div>
            </article>
        `;
    }).join('');
}

// ===== SKILL FILTERS =====

function initSkillFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Get filter value
            const filter = button.dataset.filter;
            currentFilter = filter;
            
            // Apply filter
            filterSkills(filter);
        });
    });
}

function filterSkills(filter) {
    const container = document.getElementById('skills-grid');
    if (!container) return;

    const skillItems = Array.from(container.querySelectorAll('.skill-item'));

    // Sort items: matching first, then non-matching
    const sortedItems = skillItems.sort((a, b) => {
        const aCategories = a.dataset.categories.split(' ');
        const bCategories = b.dataset.categories.split(' ');
        const aMatches = filter === 'all' || aCategories.includes(filter);
        const bMatches = filter === 'all' || bCategories.includes(filter);

        if (aMatches && !bMatches) return -1;
        if (!aMatches && bMatches) return 1;
        return 0;
    });

    // Reorder DOM elements
    sortedItems.forEach(item => {
        container.appendChild(item);

        const categories = item.dataset.categories.split(' ');

        if (filter === 'all' || categories.includes(filter)) {
            item.classList.remove('hidden', 'fade-out');
        } else {
            item.classList.add('fade-out');
            setTimeout(() => {
                item.classList.add('hidden');
            }, 200);
        }
    });
}

// ===== ENTRANCE ANIMATIONS =====

function initEntranceAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    // Check if mobile (≤1024px) - disable entrance animations on mobile
    const isMobile = window.matchMedia('(max-width: 1024px)').matches;
    
    if (isMobile) {
        // Skip entrance animations on mobile - show immediately
        animatedElements.forEach(el => el.classList.add('animate-in'));
        return;
    }
    
    // Desktop: Use IntersectionObserver for staggered entrance animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const index = Array.from(animatedElements).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => observer.observe(el));
    
    // Fallback for desktop
    setTimeout(() => {
        animatedElements.forEach(el => {
            if (!el.classList.contains('animate-in')) {
                el.classList.add('animate-in');
            }
        });
    }, 500);
}

// ===== SMOOTH SCROLL FOR PROJECTS =====

function initSmoothScroll() {
    const projectsContainer = document.querySelector('.projects-scroll');
    
    if (!projectsContainer) return;
    
    projectsContainer.addEventListener('wheel', (e) => {
        const isAtTop = projectsContainer.scrollTop === 0;
        const isAtBottom = projectsContainer.scrollTop + projectsContainer.clientHeight >= projectsContainer.scrollHeight - 1;
        
        if ((e.deltaY < 0 && !isAtTop) || (e.deltaY > 0 && !isAtBottom)) {
            e.stopPropagation();
        }
    }, { passive: true });
    
    projectsContainer.setAttribute('tabindex', '0');
    projectsContainer.addEventListener('keydown', (e) => {
        const scrollAmount = 300;
        
        switch(e.key) {
            case 'ArrowDown':
            case 'PageDown':
                e.preventDefault();
                projectsContainer.scrollBy({ top: scrollAmount, behavior: 'smooth' });
                break;
            case 'ArrowUp':
            case 'PageUp':
                e.preventDefault();
                projectsContainer.scrollBy({ top: -scrollAmount, behavior: 'smooth' });
                break;
            case 'Home':
                e.preventDefault();
                projectsContainer.scrollTo({ top: 0, behavior: 'smooth' });
                break;
            case 'End':
                e.preventDefault();
                projectsContainer.scrollTo({ top: projectsContainer.scrollHeight, behavior: 'smooth' });
                break;
        }
    });
}

// ===== PROJECT CARD TILT EFFECT =====

function initProjectTilt() {
    // Skip tilt effect on mobile (≤1024px)
    const isMobile = window.matchMedia('(max-width: 1024px)').matches;
    if (isMobile) return;

    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mousemove', handleTilt);
        card.addEventListener('mouseleave', resetTilt);
    });
}

function handleTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation (subtle, max 5 degrees)
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    // Add tilting class to disable transition during mousemove
    card.classList.add('tilting');

    // Apply transform
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
}

function resetTilt(e) {
    const card = e.currentTarget;

    // Remove tilting class to enable transition
    card.classList.remove('tilting');

    // Reset transform with transition
    card.style.transform = '';
}

// ===== UTILITY FUNCTIONS =====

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

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== CONSOLE EASTER EGG =====
console.log('%c Hugo Lundell ', 'background: linear-gradient(90deg, #b87333, #cd853f); color: #0a0a0a; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 4px;');
console.log('%c Developer & Designer ', 'color: #cd853f; font-size: 14px;');
