// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Header scroll effect
    const header = document.getElementById('header');
    
    // Function to handle scroll event
    function handleScroll() {
        if (window.scrollY > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);
    
    // Initial check in case the page is loaded scrolled
    handleScroll();
    
    // Download button functionality
    const downloadCard = document.querySelector('.download-card');
    const downloadButton = document.querySelector('.download-button');
    
    if (downloadCard && downloadButton) {
        // Track download clicks for analytics (optional)
        downloadCard.addEventListener('click', function(e) {
            // You can add analytics tracking code here
            console.log('Download initiated');
            
            // Optional: Add a small delay to show button press effect
            downloadButton.style.transform = 'scale(0.95)';
            setTimeout(() => {
                downloadButton.style.transform = '';
            }, 150);
        });
    }
});