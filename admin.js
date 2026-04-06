import { DataManager, auth, signIn, onAuth, fbSignOut } from './data.js';

let appData = null;

document.addEventListener('DOMContentLoaded', () => {
    const authApp = document.getElementById('auth-app');
    const adminApp = document.getElementById('admin-app');
    const authBtn = document.getElementById('auth-btn');
    const authErr = document.getElementById('auth-error');

    // 1. Listen for Auth State
    onAuth(auth, user => {
        if (user) {
            authApp.style.display = 'none';
            adminApp.style.display = 'block';
            initAdmin();
        } else {
            authApp.style.display = 'flex';
            adminApp.style.display = 'none';
        }
    });

    // 2. Login Flow
    authBtn.addEventListener('click', async () => {
        authErr.textContent = "Authenticating...";
        const email = document.getElementById('auth-email').value;
        const pass = document.getElementById('auth-pass').value;
        try {
            await signIn(auth, email, pass);
            authErr.textContent = "";
        } catch(error) {
            authErr.textContent = "Failed. If not registered, create user in console, or enter correct password.";
            console.error(error);
        }
    });
});

async function initAdmin() {
    // Clone data to modify locally
    appData = JSON.parse(JSON.stringify(await DataManager.getData()));
    
    populateForms();
    bindEvents();
}

function populateForms() {
    // Pursuing
    document.getElementById('pursuing-active').checked = appData.settings.pursuing.isActive;
    document.getElementById('pursuing-title').value = appData.settings.pursuing.title;
    
    // Socials
    document.getElementById('soc-linkedin').value = appData.settings.contact.linkedin;
    document.getElementById('soc-meta').value = appData.settings.contact.meta;

    renderList('projects-list', appData.projects, 'Project');
    renderList('gallery-list', appData.gallery, 'Media Item', item => `${item.type.toUpperCase()}: ${item.caption || item.src}`);
    renderList('blog-list', appData.blog, 'Post');
    renderList('testimonials-list', appData.testimonials, 'Testimonial', item => `"${item.quote}" - ${item.author}`);
}

function renderList(containerId, list, itemName, formatter = null) {
    const container = document.getElementById(containerId);
    container.innerHTML = list.map((item, index) => {
        const text = formatter ? formatter(item) : item.title;
        return `
            <div class="list-item">
                <span>${text}</span>
                <button class="btn btn-outline btn-small btn-del" data-container="${containerId}" data-index="${index}" style="border-color:red; color:red;">Remove</button>
            </div>
        `;
    }).join('');
}

// Global Event Delegation for Delete
document.addEventListener('click', e => {
    if (e.target.classList.contains('btn-del')) {
        const cId = e.target.getAttribute('data-container');
        const idx = parseInt(e.target.getAttribute('data-index'));
        
        if (cId === 'projects-list') appData.projects.splice(idx, 1);
        else if (cId === 'gallery-list') appData.gallery.splice(idx, 1);
        else if (cId === 'blog-list') appData.blog.splice(idx, 1);
        else if (cId === 'testimonials-list') appData.testimonials.splice(idx, 1);
        
        populateForms();
    }
});

let eventsBound = false;
function bindEvents() {
    if (eventsBound) return;
    eventsBound = true;

    // Save All
    document.getElementById('save-all-btn').addEventListener('click', async () => {
        document.getElementById('save-all-btn').textContent = "Saving...";
        
        appData.settings.pursuing.isActive = document.getElementById('pursuing-active').checked;
        appData.settings.pursuing.title = document.getElementById('pursuing-title').value;
        appData.settings.contact.linkedin = document.getElementById('soc-linkedin').value;
        appData.settings.contact.meta = document.getElementById('soc-meta').value;

        await DataManager.saveData(appData);
        
        document.getElementById('save-all-btn').textContent = "Save All Changes";
        alert('All changes saved successfully! Resyncing is automatic on load.');
    });

    // Logout via Exit Button
    document.querySelector('a[href="index.html"]').addEventListener('click', e => {
        e.preventDefault();
        fbSignOut(auth).then(() => {
            window.location.href = "index.html";
        });
    });

    // Add Project
    document.getElementById('add-proj-btn').addEventListener('click', () => {
        const title = document.getElementById('proj-title').value;
        const desc = document.getElementById('proj-desc').value;
        if (!title) return alert("Title required");
        appData.projects.push({
            id: Date.now(),
            title: title,
            description: desc || "",
            link: document.getElementById('proj-link').value || "#"
        });
        document.getElementById('proj-title').value = '';
        document.getElementById('proj-desc').value = '';
        document.getElementById('proj-link').value = '';
        populateForms();
    });

    // Add Gallery
    document.getElementById('add-gal-btn').addEventListener('click', () => {
        const src = document.getElementById('gal-src').value;
        if (!src) return alert("Source URL required");
        appData.gallery.push({
            id: Date.now(),
            type: document.getElementById('gal-type').value,
            src: src,
            caption: document.getElementById('gal-cap').value || ""
        });
        document.getElementById('gal-src').value = '';
        document.getElementById('gal-cap').value = '';
        populateForms();
    });

    // Add Blog
    document.getElementById('add-blog-btn').addEventListener('click', () => {
        const title = document.getElementById('blog-title').value;
        if (!title) return alert("Title required");
        appData.blog.push({
            id: Date.now(),
            title: title,
            date: document.getElementById('blog-date').value || "",
            summary: document.getElementById('blog-summary').value || "",
            link: document.getElementById('blog-link').value || "#"
        });
        document.getElementById('blog-title').value = '';
        document.getElementById('blog-date').value = '';
        document.getElementById('blog-summary').value = '';
        document.getElementById('blog-link').value = '';
        populateForms();
    });

    // Add Testimonial
    document.getElementById('add-test-btn').addEventListener('click', () => {
        const quote = document.getElementById('test-quote').value;
        if (!quote) return alert("Quote required");
        appData.testimonials.push({
            id: Date.now(),
            quote: quote,
            author: document.getElementById('test-author').value || "Anonymous",
            role: document.getElementById('test-role').value || "Peer"
        });
        document.getElementById('test-quote').value = '';
        document.getElementById('test-author').value = '';
        document.getElementById('test-role').value = '';
        populateForms();
    });
}
