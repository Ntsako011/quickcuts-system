// ===== SET MIN DATE FOR BOOKING =====
const dateInput = document.getElementById('appointment-date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// ===== BOOKING FORM SUBMISSION =====
const bookingForm = document.getElementById('bookingForm');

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

        // Save to localStorage (so it can be retrieved on admin.html)
        const bookings = JSON.parse(localStorage.getItem('quickcuts_bookings') || '[]');
        bookings.push(booking);
        localStorage.setItem('quickcuts_bookings', JSON.stringify(bookings));

        // Alert the user that the booking was made
        alert(`Booking Confirmed!\n\nBooking ID: ${booking.id}\nService: ${booking.service}\nDate: ${booking.date} at ${booking.time}\n\nWe will send you a confirmation SMS shortly.`);

        // Reset form
        this.reset();
    });
}
