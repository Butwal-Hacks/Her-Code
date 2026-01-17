// ============================================
// MOBILE MENU - Toggle navigation on small screens
// ============================================

const menuIcon = document.querySelector('.menu-icon');
const navLinks = document.querySelector('.nav-links');

// When user clicks the hamburger menu
menuIcon.addEventListener('click', function() {
    // Toggle the 'active' class to show/hide menu
    navLinks.classList.toggle('active');
});

// ============================================
// CLOSE MENU - When clicking outside
// ============================================

document.addEventListener('click', function(e) {
    // Check if click was outside menu and menu icon
    const clickedMenuIcon = menuIcon.contains(e.target);
    const clickedNavLinks = navLinks.contains(e.target);
    
    if (!clickedMenuIcon && !clickedNavLinks) {
        // Remove 'active' class to close menu
        navLinks.classList.remove('active');
    }
});

// ============================================
// CLOSE MENU - When clicking a link
// ============================================

const navLinkItems = document.querySelectorAll('.nav-links a');

// Add click event to each navigation link
for (let i = 0; i < navLinkItems.length; i++) {
    const link = navLinkItems[i];
    
    link.addEventListener('click', function() {
        // Close the mobile menu
        navLinks.classList.remove('active');
    });
}
