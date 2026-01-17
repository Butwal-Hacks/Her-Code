// Simple booking system

function bookService(serviceName) {
    const currentUser = getCurrentUser();
    
    if (!currentUser) {
        alert('Please login to book a service');
        window.location.href = 'login.html';
        return;
    }
    
    const petName = prompt('Enter your pet\'s name:');
    if (!petName) return;
    
    const date = prompt('Preferred date (YYYY-MM-DD):');
    if (!date) return;
    
    const booking = {
        user: currentUser.email,
        service: serviceName,
        pet: petName,
        date: date,
        time: new Date().toISOString()
    };
    
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    alert('Booking confirmed! We will contact you soon.');
}
