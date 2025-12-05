import { projects } from '../data/projects.js';

const modal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');
const projectGrid = document.querySelector('.projects-grid');
let previousFocus = null;

function getProjectData(title) {
    return projects.find(p => p.title === title);
}

function renderProjects(projectsToRender) {
    if (!projectGrid) return;
    projectGrid.innerHTML = projectsToRender.map(project => `
        <div class="project-card" tabindex="0" role="button" data-project-title="${project.title}"
            aria-label="View ${project.title} details">
            <img src="${project.image}" alt="${project.title} screenshot">
            <h3>${project.title}</h3>
            <p>${project.description.substring(0, 80)}...</p>
        </div>
    `).join('');

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', function() {
            const title = this.dataset.projectTitle;
            const projectData = getProjectData(title);
            if (projectData) {
                openModal(projectData, this);
            }
        });
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

function closeModal() {
    try {
        if (!modal) return;
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');

        const element = (previousFocus && document.querySelector(`[data-project-title="${previousFocus}"]`)) || document.querySelector('.projects-grid__filter-bar .active');
        if (element) element.focus();
    } catch (error) {
        console.error('Error closing modal:', error);
    }
}

function openModal(projectData, cardEl) {
    if (!modal || !modalContent) return;

    previousFocus = projectData.title;

    const layoutClass = projectData.layout === 'stacked' 
        ? 'modal-body-layout modal-layout-stacked' 
        : 'modal-body-layout modal-layout-side-by-side';

    const linksHtml = projectData.links.map(link => 
        `<a class="button" href="${link.url}" target="_blank" rel="noopener">${link.text}</a>`
    ).join('');

    const techHtml = projectData.technologies.map(tech => 
        `<span class="tech-tag">${tech}</span>`
    ).join('');

    modalContent.innerHTML = `
        <div class="modal-header">
            <h2>${projectData.title}</h2>
            <button class="modal-close-btn" aria-label="Close ${projectData.title} details">✕</button>
        </div>
        
        <div class="${layoutClass}">
            <div class="modal-image-container">
                <img src="${projectData.image}" alt="${projectData.title} screenshot" class="modal-img">
            </div>

            <div class="modal-details">
                <p>${projectData.description}</p>
                <div class="tech-stack">${techHtml}</div>
                <div class="modal-links">${linksHtml}</div>
            </div>
        </div>
    `;

    const closeBtn = modalContent.querySelector('.modal-close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    modal.onclick = function(event) {
        if (event.target === modal) {
            closeModal();
        }
    };

    modal.style.display = 'flex';
    document.body.classList.add('modal-open'); 

    if (closeBtn) closeBtn.focus();
}

function initProjectFiltering() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const allButton = document.querySelector('[data-category="all"]');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const category = this.dataset.category;
            
            let filteredProjects = projects;
            if (category !== 'all') {
                filteredProjects = projects.filter(p => p.category === category);
            }

            renderProjects(filteredProjects);
        });
    });

    if (allButton) {
        allButton.click();
    } else {
        renderProjects(projects);
    }
}

export function initProjectGallery() {
    initProjectFiltering();

    window.addEventListener('resize', () => { 
        if (modal && modal.style.display === 'flex') {
        }
    });
    
}