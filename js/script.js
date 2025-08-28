// Toggle mobile navigation
document.querySelector('.hamburger').addEventListener('click', function() {
    document.querySelector('.nav-links').classList.toggle('active');
});

// Set user name from localStorage or prompt
document.addEventListener('DOMContentLoaded', function() {
    let userName = localStorage.getItem('userName');
    
    if (!userName) {
        userName = prompt('Masukkan nama Anda:');
        if (userName) {
            localStorage.setItem('userName', userName);
        } else {
            userName = 'User';
        }
    }
    
    document.getElementById('user-name').textContent = userName;
});

// Form validation and submission
document.getElementById('message-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message-text').value.trim();
    
    // Reset errors
    document.querySelectorAll('.error').forEach(error => {
        error.style.display = 'none';
    });
    
    let isValid = true;
    
    // Validate name
    if (name === '') {
        document.getElementById('name-error').style.display = 'block';
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('email-error').style.display = 'block';
        isValid = false;
    }
    
    // Validate phone (simple validation)
    if (phone === '') {
        document.getElementById('phone-error').style.display = 'block';
        isValid = false;
    }
    
    // Validate message
    if (message === '') {
        document.getElementById('message-error').style.display = 'block';
        isValid = false;
    }
    
    // If form is valid, show result
    if (isValid) {
        // Set result values
        document.getElementById('result-name').textContent = name;
        document.getElementById('result-email').textContent = email;
        document.getElementById('result-phone').textContent = phone;
        document.getElementById('result-message').textContent = message;
        document.getElementById('result-time').textContent = new Date().toLocaleString();
        
        // Show result
        document.getElementById('result').style.display = 'block';
        
        // Scroll to result
        document.getElementById('result').scrollIntoView({ behavior: 'smooth' });
        
        // Reset form
        document.getElementById('message-form').reset();
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Close mobile menu if open
            document.querySelector('.nav-links').classList.remove('active');
            
            // Scroll to target
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});