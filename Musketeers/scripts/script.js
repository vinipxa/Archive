let mobileMenuOpen = false;

// Mobile menu toggle function
function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuOpen) {
        mobileMenu.classList.add('show');
        
    } else {
        mobileMenu.classList.remove('show');
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const mobileMenu = document.getElementById('mobileMenu');
        const menuToggle = document.querySelector('.menu-toggle');

        if (mobileMenuOpen && !mobileMenu.contains(event.target) && !menuToggle.contains(event.target)) {
            toggleMobileMenu();
        }
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && mobileMenuOpen) {
            toggleMobileMenu();
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

document.getElementById("logo").addEventListener("click", function(e) {
  e.preventDefault(); // Prevent default anchor behavior
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Export functions for global access
window.toggleMobileMenu = toggleMobileMenu;

