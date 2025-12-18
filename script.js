document.addEventListener('DOMContentLoaded', () => {
    // Simple fade-in animation on load
    document.body.style.opacity = 0;
    document.body.style.transition = 'opacity 0.8s ease-in-out';
    
    requestAnimationFrame(() => {
        document.body.style.opacity = 1;
    });

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
