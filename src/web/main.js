// ===== MOBILE MENU TOGGLE =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// ===== SET MIN DATE FOR BOOKING =====
const dateInput = document.getElementById('appointment-date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// ===== BOOKING FORM SUBMISSION =====
const bookingForm = document.getElementById('bookingForm');
const toast = document.getElementById('toast');

if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent page reload

        // Collect form data
        const formData = new FormData(this);
        const booking = {};
        formData.forEach((value, key) => {
            booking[key] = value;
        });

        // Generate booking ID
        booking.id = 'QC-' + (Math.floor(Math.random() * 9000) + 1000);
        booking.status = 'Pending';
        booking.timestamp = new Date().toISOString();

        // Save to localStorage
        const bookings = JSON.parse(localStorage.getItem('quickcuts_bookings') || '[]');
        bookings.push(booking);
        localStorage.setItem('quickcuts_bookings', JSON.stringify(bookings));

        // Show toast notification
        if (toast) {
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 5000);
        }

        // Reset form
        this.reset();
    });
}

// ===== SECRET ADMIN MODAL LOGIC =====
const secretModal = document.getElementById('secret-admin-modal');
const passcodeField = document.getElementById('admin-passcode');
const errorMsg = document.getElementById('secret-error');
const SECRET_KEY = "cuts2026"; // Access passcode

// Trigger 1: Keyboard Shortcut Ctrl + Shift + A
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        toggleSecretModal(true);
    }
    // Also allow Escape to close
    if (e.key === 'Escape') {
        toggleSecretModal(false);
    }
});

// Trigger 2: Triple-click the logo
const logo = document.getElementById('main-logo');
if (logo) {
    let logoClickCount = 0;
    let logoClickTimer = null;
    logo.addEventListener('click', () => {
        logoClickCount++;
        clearTimeout(logoClickTimer);
        logoClickTimer = setTimeout(() => {
            logoClickCount = 0;
        }, 800);

        if (logoClickCount >= 3) {
            toggleSecretModal(true);
            logoClickCount = 0;
        }
    });
}

function toggleSecretModal(show) {
    if (!secretModal) return;
    secretModal.style.display = show ? 'flex' : 'none';
    if (show) {
        passcodeField.value = '';
        errorMsg.style.display = 'none';
        setTimeout(() => passcodeField.focus(), 150);
    }
}

function checkAdminKey(event) {
    if (event.key === 'Enter') verifyAdminPasscode();
}

function verifyAdminPasscode() {
    if (passcodeField.value === SECRET_KEY) {
        window.location.href = "admin.html";
    } else {
        errorMsg.style.display = 'block';
        passcodeField.value = '';
        passcodeField.focus();
    }
}
