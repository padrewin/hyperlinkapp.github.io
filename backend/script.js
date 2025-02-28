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
    
    // Download button functionality - only apply to the button, not the whole card
    const downloadButton = document.querySelector('.download-button');
    
    if (downloadButton) {
        // Track download clicks for analytics (optional)
        downloadButton.addEventListener('click', function(e) {
            // You can add analytics tracking code here
            console.log('Download initiated');
            
            // Optional: Add a small delay to show button press effect
            downloadButton.style.transform = 'scale(0.95)';
            setTimeout(() => {
                downloadButton.style.transform = '';
            }, 150);
        });
    }
    
    // Detect system color scheme preference for disk icon
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    function updateTheme(isDark) {
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        
        // Optional: Dynamically update the disk icon image
        const diskIcon = document.querySelector('.disk-icon');
        if (diskIcon) {
            diskIcon.src = isDark ? '/assets/disk-icon-dark.png' : '/assets/disk-icon-light.png';
        }
    }
    
    // Set initial theme
    updateTheme(prefersDarkScheme.matches);
    
    // Listen for changes in color scheme preference
    prefersDarkScheme.addEventListener('change', (event) => {
        updateTheme(event.matches);
    });
});