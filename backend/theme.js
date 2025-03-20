// Prevent transitions during initial page load
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('preload');
    
    window.addEventListener('load', () => {
        document.body.classList.remove('preload');
    });
});

document.addEventListener('DOMContentLoaded', function() {
    initThemeToggle();
});

function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    
    // Check system preference
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Check if user has manually overridden the theme
    const hasManualTheme = localStorage.getItem('theme-override') === 'true';
    
    // Determine initial theme
    const savedTheme = localStorage.getItem('theme');
    
    // Function to set theme based on system preference if no manual override
    function updateThemeFromSystem() {
        if (!hasManualTheme) {
            const newTheme = systemPrefersDark.matches ? 'dark' : 'light';
            setTheme(newTheme);
        }
    }
    
    // Initial theme setup
    if (hasManualTheme) {
        // Use the manually selected theme
        setTheme(savedTheme);
    } else {
        // Use system preference
        updateThemeFromSystem();
    }
    
    // Listen for system theme changes
    systemPrefersDark.addListener(updateThemeFromSystem);
    
    // Toggle between dark and light theme when button is clicked
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            // Add a class to body to trigger the transition effect
            document.body.classList.add('theme-transitioning');
            
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            // Apply the theme change and save preference
            setTheme(newTheme);
            localStorage.setItem('theme', newTheme);
            localStorage.setItem('theme-override', 'true');
            
            // Remove the transition class after the transition completes
            setTimeout(() => {
                document.body.classList.remove('theme-transitioning');
            }, 600);
        });
    }
}

function setTheme(theme) {
    // Apply theme to HTML element
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update disk icon based on website theme with a more refined fade effect
    const diskIcon = document.querySelector('.disk-icon');
    if (diskIcon) {
        // Add a transition class for CSS-based smoothing
        diskIcon.classList.add('icon-transitioning');
        
        // Fade out effect
        diskIcon.style.opacity = '0';
        
        setTimeout(() => {
            // Change source after fade-out
            diskIcon.src = theme === 'dark' ? '/assets/disk-icon-dark.png' : '/assets/disk-icon-light.png';
            
            // Slight delay to ensure src change is processed
            requestAnimationFrame(() => {
                // Fade back in
                diskIcon.style.opacity = '1';
                
                // Remove transition class after transition
                setTimeout(() => {
                    diskIcon.classList.remove('icon-transitioning');
                }, 350);
            });
        }, 250);
    }
    
    // Optional: update meta theme color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
        metaThemeColor.setAttribute('content', theme === 'dark' ? '#9b4386' : '#c570b1');
    }
    
    // Dispatch an event that theme has changed
    document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
}

// Reset theme override if needed
function resetThemeOverride() {
    localStorage.removeItem('theme-override');
    localStorage.removeItem('theme');
    initThemeToggle();
}