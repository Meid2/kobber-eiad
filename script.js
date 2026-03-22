// --- 1. Mobile Menu Toggle ---
const mobileMenuButton = document.querySelector('.mobile-menu-button');
const mobileMenu = document.querySelector('.mobile-menu');

if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// --- 2. Smooth Scrolling for Navigation Links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        // Close mobile menu if open
        if (mobileMenu) {
            mobileMenu.classList.add('hidden');
        }
    });
});

// --- 3. Form Submission (Send to WhatsApp) ---
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const product = document.getElementById('product').value;
        const message = document.getElementById('message').value.trim();

        // Workshop WhatsApp number
        const workshopPhone = "201282386043";

        // Format message
        const whatsappMessage = `
*طلب جديد من الموقع الإلكتروني* 🌟
---------------------------
👤 *الاسم:* ${name}
📱 *رقم الهاتف:* ${phone}
🛠️ *المنتج المطلوب:* ${product}
📝 *التفاصيل:*
${message}
---------------------------
تم الإرسال تلقائياً من موقع كوبر وأياد.
        `.trim();

        // Create WhatsApp URL
        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappUrl = `https://wa.me/${workshopPhone}?text=${encodedMessage}`;

        // Open WhatsApp in new window
        window.open(whatsappUrl, '_blank');

        // Reset form and show success message
        contactForm.reset();
        alert('شكرًا لتواصلك معنا! سيتم تحويلك إلى واتساب لإرسال الطلب. ✅');
    });
}

// --- 4. Scroll Animation for Product Cards ---
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Animate only once
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card').forEach(card => {
    observer.observe(card);
});

// --- 5. Dynamic Year in Footer ---
const yearElement = document.getElementById('currentYear');
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// --- 6. Navbar Shadow on Scroll ---
const navbar = document.querySelector('nav');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-xl');
        } else {
            navbar.classList.remove('shadow-xl');
        }
    });
}

// --- 7. WhatsApp Float Click Tracking (Optional) ---
const whatsappFloat = document.querySelector('.whatsapp-float');
if (whatsappFloat) {
    whatsappFloat.addEventListener('click', () => {
        console.log('WhatsApp button clicked - User: محمد عيد صبحي');
    });
}