// Chennai DSA Website - JavaScript Functions
// Author: GitHub Copilot
// Purpose: Interactive features, EMI calculator, form validation, animations

// ==================== Mobile Menu Toggle ====================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('show');
        const isExpanded = mobileMenu.classList.contains('show');
        mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
        
        // Update button icon (if using icon libraries)
        const icon = mobileMenuBtn.querySelector('svg');
        if (icon) {
            // Toggle between hamburger and close icon
            icon.innerHTML = isExpanded 
                ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />'
                : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />';
        }
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (event) => {
    if (mobileMenu && mobileMenuBtn) {
        if (!mobileMenu.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
            mobileMenu.classList.remove('show');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
    }
});

// ==================== Sticky Header ====================
const header = document.querySelector('header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header?.classList.add('shadow-lg');
    } else {
        header?.classList.remove('shadow-lg');
    }
    
    lastScrollY = window.scrollY;
});

// ==================== EMI Calculator ====================
const emiCalculator = {
    loanAmount: 500000,
    interestRate: 10.5,
    tenure: 60,
    
    init: function() {
        // Get DOM elements
        this.loanAmountInput = document.getElementById('loan-amount');
        this.loanAmountValue = document.getElementById('loan-amount-value');
        this.interestRateInput = document.getElementById('interest-rate');
        this.interestRateValue = document.getElementById('interest-rate-value');
        this.tenureInput = document.getElementById('tenure');
        this.tenureValue = document.getElementById('tenure-value');
        this.emiResult = document.getElementById('emi-result');
        this.totalAmountResult = document.getElementById('total-amount');
        this.totalInterestResult = document.getElementById('total-interest');
        
        // Add event listeners
        if (this.loanAmountInput) {
            this.loanAmountInput.addEventListener('input', () => this.updateCalculator());
            this.interestRateInput.addEventListener('input', () => this.updateCalculator());
            this.tenureInput.addEventListener('input', () => this.updateCalculator());
            
            // Initial calculation
            this.updateCalculator();
        }
    },
    
    updateCalculator: function() {
        // Get values
        this.loanAmount = parseInt(this.loanAmountInput.value);
        this.interestRate = parseFloat(this.interestRateInput.value);
        this.tenure = parseInt(this.tenureInput.value);
        
        // Update display values
        this.loanAmountValue.textContent = this.formatCurrency(this.loanAmount);
        this.interestRateValue.textContent = this.interestRate.toFixed(1) + '%';
        this.tenureValue.textContent = this.tenure + ' months';
        
        // Calculate EMI
        const result = this.calculateEMI(this.loanAmount, this.interestRate, this.tenure);
        
        // Display results with animation
        this.animateValue(this.emiResult, 0, result.emi, 500);
        this.animateValue(this.totalAmountResult, 0, result.totalAmount, 500);
        this.animateValue(this.totalInterestResult, 0, result.totalInterest, 500);
    },
    
    calculateEMI: function(principal, annualRate, tenureMonths) {
        // EMI Formula: [P x R x (1+R)^N]/[(1+R)^N-1]
        const monthlyRate = annualRate / (12 * 100);
        const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) / 
                    (Math.pow(1 + monthlyRate, tenureMonths) - 1);
        
        const totalAmount = emi * tenureMonths;
        const totalInterest = totalAmount - principal;
        
        return {
            emi: Math.round(emi),
            totalAmount: Math.round(totalAmount),
            totalInterest: Math.round(totalInterest)
        };
    },
    
    formatCurrency: function(amount) {
        // Indian currency format with lakhs and crores
        if (amount >= 10000000) {
            return '₹' + (amount / 10000000).toFixed(2) + ' Cr';
        } else if (amount >= 100000) {
            return '₹' + (amount / 100000).toFixed(2) + ' L';
        } else {
            return '₹' + amount.toLocaleString('en-IN');
        }
    },
    
    animateValue: function(element, start, end, duration) {
        if (!element) return;
        
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                current = end;
                clearInterval(timer);
            }
            element.textContent = this.formatCurrency(Math.round(current));
        }, 16);
    }
};

// Initialize EMI calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    emiCalculator.init();
});

// ==================== Form Validation ====================
const formValidator = {
    validateEmail: function(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },
    
    validatePhone: function(phone) {
        // Indian phone number format (10 digits)
        const regex = /^[6-9]\d{9}$/;
        return regex.test(phone.replace(/\s+/g, ''));
    },
    
    validatePAN: function(pan) {
        // Indian PAN format: AAAAA9999A
        const regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
        return regex.test(pan.toUpperCase());
    },
    
    validateAadhar: function(aadhar) {
        // Aadhar format: 12 digits
        const regex = /^\d{12}$/;
        return regex.test(aadhar.replace(/\s+/g, ''));
    },
    
    validatePincode: function(pincode) {
        // Indian pincode format: 6 digits
        const regex = /^[1-9][0-9]{5}$/;
        return regex.test(pincode);
    },
    
    showError: function(input, message) {
        const formGroup = input.parentElement;
        const errorElement = formGroup.querySelector('.error-message') || 
                           document.createElement('p');
        
        errorElement.className = 'error-message text-red-600 text-sm mt-1';
        errorElement.textContent = message;
        
        if (!formGroup.querySelector('.error-message')) {
            formGroup.appendChild(errorElement);
        }
        
        input.classList.add('border-red-500');
        input.setAttribute('aria-invalid', 'true');
    },
    
    clearError: function(input) {
        const formGroup = input.parentElement;
        const errorElement = formGroup.querySelector('.error-message');
        
        if (errorElement) {
            errorElement.remove();
        }
        
        input.classList.remove('border-red-500');
        input.setAttribute('aria-invalid', 'false');
    },
    
    validateForm: function(form) {
        let isValid = true;
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        
        inputs.forEach(input => {
            this.clearError(input);
            
            if (!input.value.trim()) {
                this.showError(input, 'This field is required');
                isValid = false;
                return;
            }
            
            // Type-specific validation
            if (input.type === 'email' && !this.validateEmail(input.value)) {
                this.showError(input, 'Please enter a valid email address');
                isValid = false;
            }
            
            if (input.type === 'tel' && !this.validatePhone(input.value)) {
                this.showError(input, 'Please enter a valid 10-digit mobile number');
                isValid = false;
            }
            
            if (input.name === 'pan' && !this.validatePAN(input.value)) {
                this.showError(input, 'Please enter a valid PAN number (e.g., ABCDE1234F)');
                isValid = false;
            }
            
            if (input.name === 'aadhar' && !this.validateAadhar(input.value)) {
                this.showError(input, 'Please enter a valid 12-digit Aadhar number');
                isValid = false;
            }
            
            if (input.name === 'pincode' && !this.validatePincode(input.value)) {
                this.showError(input, 'Please enter a valid 6-digit pincode');
                isValid = false;
            }
        });
        
        return isValid;
    }
};

// ==================== Contact Form Handler ====================
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!formValidator.validateForm(this)) {
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Show success message
            alert('Thank you! We will contact you within 24 hours.');
            
            // Reset form
            this.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }, 2000);
    });
}

// ==================== Loan Application Form Handler ====================
const loanApplicationForm = document.getElementById('loan-application-form');

if (loanApplicationForm) {
    loanApplicationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!formValidator.validateForm(this)) {
            // Scroll to first error
            const firstError = this.querySelector('.error-message');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner"></span> Processing...';
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Show success message
            alert('Application submitted successfully! Our team will review your application and contact you soon.');
            
            // Redirect to thank you page or reset form
            window.location.href = '/thank-you.html';
        }, 2000);
    });
}

// ==================== Smooth Scroll ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Update URL without jumping
            history.pushState(null, null, href);
            
            // Set focus for accessibility
            target.setAttribute('tabindex', '-1');
            target.focus();
        }
    });
});

// ==================== Scroll Animations ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.card, .feature-card, .loan-card, .testimonial-card');
    animateElements.forEach(el => observer.observe(el));
});

// ==================== FAQ Accordion ====================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    
    if (question && answer) {
        question.addEventListener('click', () => {
            const isOpen = answer.style.maxHeight;
            
            // Close all FAQ items
            document.querySelectorAll('.faq-answer').forEach(a => {
                a.style.maxHeight = null;
                a.previousElementSibling.setAttribute('aria-expanded', 'false');
            });
            
            // Open clicked item if it was closed
            if (!isOpen) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                question.setAttribute('aria-expanded', 'true');
            }
        });
    }
});

// ==================== Real-Time Ticker ====================
function updateTicker() {
    const ticker = document.querySelector('.ticker-content');
    if (!ticker) return;
    
    // Clone ticker content for seamless loop
    const tickerItems = ticker.innerHTML;
    ticker.innerHTML = tickerItems + tickerItems;
}

document.addEventListener('DOMContentLoaded', updateTicker);

// ==================== Loan Eligibility Quick Check ====================
const eligibilityChecker = {
    check: function(income, age, cibilScore, employmentType) {
        let eligible = true;
        const reasons = [];
        
        // Minimum income check
        if (income < 15000) {
            eligible = false;
            reasons.push('Minimum monthly income of ₹15,000 required');
        }
        
        // Age check
        if (age < 21 || age > 65) {
            eligible = false;
            reasons.push('Age must be between 21 and 65 years');
        }
        
        // CIBIL score check
        if (cibilScore < 650) {
            eligible = false;
            reasons.push('CIBIL score should be 650 or above');
        }
        
        return {
            eligible,
            reasons,
            message: eligible 
                ? 'Great! You meet our basic eligibility criteria.' 
                : 'You may not meet some eligibility criteria.'
        };
    }
};

// ==================== Notification System ====================
const notificationSystem = {
    show: function(message, type = 'info', duration = 5000) {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} fixed top-4 right-4 z-50 max-w-md shadow-xl slide-up`;
        notification.innerHTML = `
            <div class="flex items-center justify-between">
                <p>${message}</p>
                <button class="ml-4 text-2xl" onclick="this.parentElement.parentElement.remove()">&times;</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after duration
        setTimeout(() => {
            notification.remove();
        }, duration);
    }
};

// ==================== Local Storage Helper ====================
const storage = {
    set: function(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('Error saving to localStorage:', e);
        }
    },
    
    get: function(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.error('Error reading from localStorage:', e);
            return null;
        }
    },
    
    remove: function(key) {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.error('Error removing from localStorage:', e);
        }
    }
};

// ==================== Analytics & Tracking ====================
const analytics = {
    trackPageView: function(pageName) {
        console.log('Page view:', pageName);
        // Replace with actual analytics code (Google Analytics, etc.)
        // gtag('event', 'page_view', { page_title: pageName });
    },
    
    trackEvent: function(category, action, label) {
        console.log('Event:', category, action, label);
        // Replace with actual analytics code
        // gtag('event', action, { event_category: category, event_label: label });
    },
    
    trackFormSubmit: function(formName) {
        this.trackEvent('Form', 'Submit', formName);
    },
    
    trackCTAClick: function(ctaName) {
        this.trackEvent('CTA', 'Click', ctaName);
    }
};

// Track all CTA clicks
document.querySelectorAll('.btn, .cta-button').forEach(button => {
    button.addEventListener('click', function() {
        const ctaText = this.textContent.trim();
        analytics.trackCTAClick(ctaText);
    });
});

// ==================== Performance Monitoring ====================
window.addEventListener('load', () => {
    // Log page load time
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log('Page Load Time:', pageLoadTime + 'ms');
    
    // Track Core Web Vitals (if supported)
    if ('PerformanceObserver' in window) {
        // Largest Contentful Paint
        const lcpObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];
            console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
        
        // First Input Delay
        const fidObserver = new PerformanceObserver((list) => {
            list.getEntries().forEach((entry) => {
                console.log('FID:', entry.processingStart - entry.startTime);
            });
        });
        fidObserver.observe({ entryTypes: ['first-input'] });
    }
});

// ==================== Accessibility Enhancements ====================
// Skip to main content
const skipLink = document.querySelector('.skip-link');
if (skipLink) {
    skipLink.addEventListener('click', (e) => {
        e.preventDefault();
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.setAttribute('tabindex', '-1');
            mainContent.focus();
        }
    });
}

// Keyboard navigation for dropdowns
document.querySelectorAll('[role="button"]').forEach(button => {
    button.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            button.click();
        }
    });
});

// ==================== Cookie Consent (Optional) ====================
function showCookieConsent() {
    const consent = storage.get('cookieConsent');
    
    if (!consent) {
        const banner = document.createElement('div');
        banner.className = 'fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 z-50';
        banner.innerHTML = `
            <div class="container mx-auto flex flex-col md:flex-row items-center justify-between">
                <p class="mb-4 md:mb-0">We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.</p>
                <button id="accept-cookies" class="btn btn-primary">Accept</button>
            </div>
        `;
        
        document.body.appendChild(banner);
        
        document.getElementById('accept-cookies').addEventListener('click', () => {
            storage.set('cookieConsent', true);
            banner.remove();
        });
    }
}

// Uncomment to enable cookie consent banner
// document.addEventListener('DOMContentLoaded', showCookieConsent);

// ==================== Export for Testing ====================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        emiCalculator,
        formValidator,
        eligibilityChecker,
        notificationSystem,
        storage,
        analytics
    };
}
