import { initDarkMode } from './theme.js';
import { initProjectGallery } from './gallery.js';
import { initContactForm } from './contact.js';

function initApp() {
    initDarkMode();

    if (document.querySelector('.projects-grid')) {
        initProjectGallery();
    }

    if (document.getElementById('contactForm')) {
        initContactForm();
    }
}

document.addEventListener('DOMContentLoaded', initApp);