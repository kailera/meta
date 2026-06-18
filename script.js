document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // THEME TOGGLER
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Check for saved theme preference, otherwise check system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
    }
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        let newTheme = 'light';
        
        if (currentTheme === 'light') {
            newTheme = 'dark';
        }
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // ==========================================================================
    // MOBILE NAVIGATION MENU
    // ==========================================================================
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Toggle hamburger icon between ☰ and ✕
            const isOpened = navMenu.classList.contains('active');
            mobileNavToggle.innerHTML = isOpened ? '&#10005;' : '&#9776;';
        });
        
        // Close menu when clicking a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileNavToggle.innerHTML = '&#9776;';
            });
        });
    }

    // ==========================================================================
    // ACTIVE NAVIGATION LINK ON SCROLL (only if index page)
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
            
            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    document.querySelector('.nav-menu a.active')?.classList.remove('active');
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }
    
    if (sections.length > 0) {
        window.addEventListener('scroll', highlightNavLink);
    }

    // ==========================================================================
    // CONTACT FORM VALIDATION & HANDLING
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formAlert = document.getElementById('form-alert');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const phone = document.getElementById('form-phone').value.trim();
            const message = document.getElementById('form-message').value.trim();
            
            // Reset validation states
            let isValid = true;
            
            if (!name) {
                showError('form-name', 'Por favor, insira seu nome.');
                isValid = false;
            } else {
                clearError('form-name');
            }
            
            if (!email || !validateEmail(email)) {
                showError('form-email', 'Por favor, insira um e-mail válido.');
                isValid = false;
            } else {
                clearError('form-email');
            }
            
            if (!phone) {
                showError('form-phone', 'Por favor, insira seu telefone de contato.');
                isValid = false;
            } else {
                clearError('form-phone');
            }
            
            if (!message) {
                showError('form-message', 'Por favor, insira sua mensagem.');
                isValid = false;
            } else {
                clearError('form-message');
            }
            
            if (isValid) {
                // Simulate form submission
                const submitBtn = contactForm.querySelector('.submit-btn');
                const originalBtnText = submitBtn.innerHTML;
                
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Enviando...';
                
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                    
                    if (formAlert) {
                        formAlert.style.display = 'flex';
                        formAlert.innerHTML = `
                            <span style="font-size: 1.25rem;">✓</span>
                            <div>
                                <strong>Mensagem enviada com sucesso!</strong><br>
                                Entraremos em contato em breve para fornecer o suporte necessário.
                            </div>
                        `;
                        
                        // Scroll to alert
                        formAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        
                        // Hide alert after 8 seconds
                        setTimeout(() => {
                            formAlert.style.display = 'none';
                        }, 8000);
                    }
                }, 1500);
            }
        });
    }
    
    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const feedback = document.getElementById(`${fieldId}-feedback`);
        if (field && feedback) {
            field.style.borderColor = '#ef4444';
            feedback.textContent = message;
            feedback.className = 'form-feedback error';
        }
    }
    
    function clearError(fieldId) {
        const field = document.getElementById(fieldId);
        const feedback = document.getElementById(`${fieldId}-feedback`);
        if (field && feedback) {
            field.style.borderColor = '';
            feedback.textContent = '';
            feedback.className = 'form-feedback';
        }
    }
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }
});
