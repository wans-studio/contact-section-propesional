// DOM Elements
const contactSection = document.getElementById('contact');
const contactForm = document.getElementById('contactForm');
const notification = document.getElementById('notification');

// Form Fields
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const agreementInput = document.getElementById('agreement');

// Error Messages
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const subjectError = document.getElementById('subjectError');
const messageError = document.getElementById('messageError');
const agreementError = document.getElementById('agreementError');

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe contact section
if (contactSection) {
    observer.observe(contactSection);
}

// Email Validation Function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show Error Function
function showError(input, errorElement, message) {
    input.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

// Clear Error Function
function clearError(input, errorElement) {
    input.classList.remove('error');
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

// Validate Field Function
function validateField(input, errorElement, fieldName) {
    const value = input.value.trim();
    
    if (!value) {
        showError(input, errorElement, `${fieldName} harus diisi`);
        return false;
    }
    
    if (input.type === 'email' && !isValidEmail(value)) {
        showError(input, errorElement, 'Format email tidak valid');
        return false;
    }
    
    if (input.type === 'checkbox' && !input.checked) {
        showError(input, errorElement, 'Anda harus menyetujui kebijakan privasi');
        return false;
    }
    
    clearError(input, errorElement);
    return true;
}

// Real-time Validation
nameInput.addEventListener('input', () => {
    if (nameInput.value.trim()) {
        clearError(nameInput, nameError);
    }
});

emailInput.addEventListener('input', () => {
    if (emailInput.value.trim() && isValidEmail(emailInput.value.trim())) {
        clearError(emailInput, emailError);
    }
});

subjectInput.addEventListener('input', () => {
    if (subjectInput.value.trim()) {
        clearError(subjectInput, subjectError);
    }
});

messageInput.addEventListener('input', () => {
    if (messageInput.value.trim()) {
        clearError(messageInput, messageError);
    }
});

agreementInput.addEventListener('change', () => {
    if (agreementInput.checked) {
        clearError(agreementInput, agreementError);
    }
});

// Show Notification Function
function showNotification(message, type) {
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 5000);
}

// Form Submit Handler
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Validate all fields
    const isNameValid = validateField(nameInput, nameError, 'Nama');
    const isEmailValid = validateField(emailInput, emailError, 'Email');
    const isSubjectValid = validateField(subjectInput, subjectError, 'Subjek');
    const isMessageValid = validateField(messageInput, messageError, 'Pesan');
    const isAgreementValid = validateField(agreementInput, agreementError, 'Persetujuan');
    
    // Check if all fields are valid
    if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid || !isAgreementValid) {
        showNotification('Mohon lengkapi semua field yang wajib diisi', 'error');
        return;
    }
    
    // Get form data
    const formData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        subject: subjectInput.value.trim(),
        message: messageInput.value.trim(),
        agreement: agreementInput.checked
    };
    
    // Disable submit button
    const submitBtn = contactForm.querySelector('.submit-btn');
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'Mengirim...';
    
    try {
        // Simulate API call (replace with actual API endpoint)
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Log form data (in production, send to server)
        console.log('Form Data:', formData);
        
        // Show success notification
        showNotification('Pesan Anda berhasil dikirim! Kami akan segera menghubungi Anda.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Clear all errors
        clearError(nameInput, nameError);
        clearError(emailInput, emailError);
        clearError(subjectInput, subjectError);
        clearError(messageInput, messageError);
        clearError(agreementInput, agreementError);
        
    } catch (error) {
        // Show error notification
        showNotification('Terjadi kesalahan. Silakan coba lagi nanti.', 'error');
        console.error('Error:', error);
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn-text').textContent = 'Kirim Pesan';
    }
});

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Interactive icon animations
const infoItems = document.querySelectorAll('.info-item');
infoItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        const icon = item.querySelector('.info-icon');
        icon.style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    item.addEventListener('mouseleave', () => {
        const icon = item.querySelector('.info-icon');
        icon.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Social links hover effect
const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Prevent form submission on Enter key in input fields (except textarea)
const inputs = contactForm.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
        }
    });
});

// Auto-resize textarea
messageInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
});

// Initialize animations on page load
window.addEventListener('load', () => {
    // Trigger initial animations
    setTimeout(() => {
        contactSection.classList.add('visible');
    }, 100);
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Recalculate any responsive elements if needed
        console.log('Window resized');
    }, 250);
});