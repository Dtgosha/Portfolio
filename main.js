import { DataManager } from './data.js';

// Main application logic

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Initial Data Render
    await renderData();

    // 2. Custom Cursor
    initCursor();

    // 3. Scroll Reveal Animations
    initScrollReveal();

    // 4. Lightbox interactions
    initLightbox();

    // 5. Admin Trigger
    initAdminTrigger();
});

async function renderData() {
    const data = await DataManager.getData();

    // Currently Pursuing
    const pursuingContainer = document.getElementById('pursuing-container');
    if (data.settings.pursuing.isActive) {
        pursuingContainer.innerHTML = `
            <div class="pulse-badge"><div class="pulse-dot"></div> In Progress</div>
            <div class="pursuing-text">${data.settings.pursuing.title}</div>
        `;
    }

    // Projects
    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = data.projects.map(project => `
        <div class="project-card">
            <div class="project-header">
                <h3 class="project-title">${project.title}</h3>
            </div>
            <p class="project-desc">${project.description}</p>
            <div>
                <a href="${project.link}" class="project-link">View Details</a>
            </div>
        </div>
    `).join('');

    // Gallery
    const galleryGrid = document.getElementById('gallery-grid');
    galleryGrid.innerHTML = data.gallery.map(item => {
        if (item.type === 'video') {
            return `
                <div class="gallery-item" data-type="video" data-src="${item.src}">
                    <video src="${item.src}" muted loop autoplay playsinline></video>
                    <div class="gallery-overlay"><span>Play</span></div>
                </div>
            `;
        }
        return `
            <div class="gallery-item" data-type="image" data-src="${item.src}">
                <img src="${item.src}" alt="${item.caption}">
                <div class="gallery-overlay"><span>View</span></div>
            </div>
        `;
    }).join('');

    // Blog
    const blogGrid = document.getElementById('blog-grid');
    blogGrid.innerHTML = data.blog.map(post => `
        <div class="blog-card">
            <div class="blog-header">
                <span style="font-family: var(--font-accent); opacity: 0.7;">${post.date}</span>
                <h3 class="blog-title">${post.title}</h3>
            </div>
            <p class="blog-content">${post.summary}</p>
            <div>
                <a href="${post.link}" class="blog-link">Read More</a>
            </div>
        </div>
    `).join('');

    // Testimonials
    const testimonialsWrapper = document.getElementById('testimonials-wrapper');
    testimonialsWrapper.innerHTML = data.testimonials.map(t => `
        <div class="testimonial-card">
            <p class="testimonial-quote">"${t.quote}"</p>
            <h4 class="testimonial-author">${t.author}</h4>
            <span class="testimonial-role">${t.role}</span>
        </div>
    `).join('');

    // Skills
    const skillsContainer = document.getElementById('skills-container');
    const cols = Object.values(data.skills);
    
    // We update class inside layout wrapper
    skillsContainer.innerHTML = cols.map(col => `
        <div class="skills-col">
            <h3>${col.title}</h3>
            <ul>
                ${col.items.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
    `).join('');
    
    // Convert to grid
    skillsContainer.className = 'about-grid';
    skillsContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(200px, 1fr))';

    // Contact
    document.getElementById('linkedin-link').href = data.settings.contact.linkedin;
    document.getElementById('meta-link').href = data.settings.contact.meta;
}

function initCursor() {
    const cursor = document.querySelector('.custom-cursor');
    
    document.addEventListener('mousemove', e => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    const hoverTargets = document.querySelectorAll('a, button, .gallery-item, .admin-trigger');
    
    document.body.addEventListener('mouseover', e => {
        if (e.target.closest('a') || e.target.closest('button') || e.target.closest('.gallery-item') || e.target.closest('.admin-trigger')) {
            cursor.classList.add('hover');
        }
    });
    
    document.body.addEventListener('mouseout', e => {
        if (e.target.closest('a') || e.target.closest('button') || e.target.closest('.gallery-item') || e.target.closest('.admin-trigger')) {
            cursor.classList.remove('hover');
        }
    });

    // Handle iframe / window leaving to hide cursor
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
    });
}

function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // trigger initially
}

function initLightbox() {
    const modal = document.getElementById('lightbox-modal');
    const content = document.getElementById('lightbox-content');
    const closeBtn = document.getElementById('lightbox-close');

    document.getElementById('gallery-grid').addEventListener('click', (e) => {
        const item = e.target.closest('.gallery-item');
        if (!item) return;

        const type = item.getAttribute('data-type');
        const src = item.getAttribute('data-src');

        if (type === 'image') {
            content.innerHTML = `<img src="${src}" alt="Gallery Large">`;
        } else if (type === 'video') {
            content.innerHTML = `<video src="${src}" controls autoplay></video>`;
        }
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        content.innerHTML = '';
        document.body.style.overflow = '';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeBtn.click();
        }
    });
}

function initAdminTrigger() {
    let clickCount = 0;
    let timer = null;
    const trigger = document.getElementById('admin-trigger');
    
    trigger.addEventListener('click', () => {
        clickCount++;
        
        if (clickCount === 1) {
            timer = setTimeout(() => {
                clickCount = 0;
            }, 2000);
        }
        
        if (clickCount >= 3) {
            clearTimeout(timer);
            clickCount = 0;
            window.location.href = "admin.html";
        }
    });
}
