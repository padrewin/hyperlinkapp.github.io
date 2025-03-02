// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

// Console message for curious humans
const consoleStyles = [
    'font-size: 18px',
    'font-weight: bold',
    'color: #e8a4fde6',
    'background-color: #1c1917',
    'padding: 10px 20px',
    'border-radius: 5px',
    'border: 2px solid #fb923c',
    'text-shadow: 0 1px 1px rgba(0,0,0,0.2)',
    'text-align: center',    // This doesn't actually work in console, but we'll use padding
    'display: block',        // Also doesn't work, but helps conceptually
    'width: 100%'           // Also doesn't work, but helps conceptually
].join(';');

// Helper function to center text
function centerText(text, width = 50) {
    const padding = Math.max(0, Math.floor((width - text.length) / 2));
    return ' '.repeat(padding) + text;
}

// Main heading
console.log('%cDo you like Hyperlink?', consoleStyles);

// Add a decorative divider
console.log('%c' + centerText('✨ ✨ ✨', 40), 'font-size: 16px; color: #fb923c;');

// Subheadings
const subStyle = 'font-size: 14px; color: #fed7aa;';
console.log('%c' + centerText('Happy to have you explore under the hood!'), subStyle);
console.log('%c' + centerText('Find any interesting bugs?'), subStyle);
console.log('%c' + centerText('You can report them on my GitHub or Discord'), subStyle);

// Add a decorative divider
console.log('%c' + centerText('✨ ✨ ✨', 40), 'font-size: 16px; color: #fb923c;');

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
    
    // Initialize the story modal functionality
    initStoryModal();
});