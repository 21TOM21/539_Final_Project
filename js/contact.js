function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (field) {
        let errorEl = field.nextElementSibling;
        if (!errorEl || !errorEl.classList.contains('error-message')) {
            errorEl = document.createElement('div');
            errorEl.classList.add('error-message');
            field.parentNode.insertBefore(errorEl, field.nextSibling);
        }
        errorEl.textContent = message;
        errorEl.style.display = 'block';
        field.classList.add('error-border');
    }
}

function clearErrors(fieldId) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.classList.remove('error-border');
        const errorEl = field.nextElementSibling;
        if (errorEl && errorEl.classList.contains('error-message')) {
            errorEl.style.display = 'none';
        }
    }
}

function validateForm() {
    let isValid = true;
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    clearErrors('name');
    clearErrors('email');
    clearErrors('message');

    if (!name || !name.value.trim()) {
        showError('name', 'Please enter your name');
        isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !email.value.trim()) {
        showError('email', 'Please enter your email address');
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }

    if (!message || !message.value.trim()) {
        showError('message', 'Please enter your message');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showError('message', 'Message must be at least 10 characters long');
        isValid = false;
    }

    return isValid;
}

export function initContactForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.querySelector('.success-message');
    
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        if (validateForm()) {
            if (successMessage) {
                form.reset();
                form.style.display = 'none';
                successMessage.style.display = 'block';
            } else {
                alert('Form submitted successfully!');
                form.reset();
            }
        }
    });

    form.querySelectorAll('input, textarea').forEach(field => {
        field.addEventListener('input', () => clearErrors(field.id));
    });
}