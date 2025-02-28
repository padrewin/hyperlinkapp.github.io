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
    
    // Initialize the story modal functionality
    initStoryModal();
});

// Story modal functionality
function initStoryModal() {
    const storyButton = document.querySelector('.story-button');
    const modal = document.getElementById('story-modal');
    const closeButton = document.getElementById('close-modal');
    const typingText = document.getElementById('typing-text');
    const body = document.body;
    
    // Animation control variables
    let typingTimeout = null;
    let isTyping = false;
    
    // The story content
    const storyContent = `Hyperlink was born in a moment of transition.

Moving from Arc browser to Safari, I missed the simple joy of instantly copying a URL with ⇧⌘C. This small feature had quietly woven itself into my daily rhythm.

Safari, despite its elegance, lacked this subtle convenience. Rather than adapt to its absence, I created a solution that would follow me across any browser.

Hyperlink emerged as a bridge—a lightweight, unobtrusive tool bringing universal functionality to every browsing experience.

Welcome to a new way of experiencing your Mac.`;
    
    // Function to lock background scrolling
    function lockBackgroundScroll() {
        // Save current scroll position
        const scrollY = window.scrollY;
        
        // Apply styles to lock the body
        body.style.position = 'fixed';
        body.style.top = `-${scrollY}px`;
        body.style.width = '100%';
        body.style.overflowY = 'hidden';
        
        // Store scroll position for later restoration
        body.setAttribute('data-scroll-position', scrollY.toString());
    }
    
    // Function to restore background scrolling
    function unlockBackgroundScroll() {
        // Remove fixed positioning
        body.style.position = '';
        body.style.top = '';
        body.style.width = '';
        body.style.overflowY = '';
        
        // Restore original scroll position
        const scrollY = parseInt(body.getAttribute('data-scroll-position') || '0');
        window.scrollTo(0, scrollY);
    }
    
    // Function to stop any ongoing animation
    function stopAnimation() {
        isTyping = false;
        if (typingTimeout) {
            clearTimeout(typingTimeout);
            typingTimeout = null;
        }
    }
    
    // Show modal when clicking the button
    if (storyButton) {
        storyButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Only open if not already open
            if (modal.classList.contains('hidden')) {
                modal.classList.remove('hidden');
                
                // Small delay to ensure proper transition
                setTimeout(() => {
                    lockBackgroundScroll();
                    modal.classList.add('visible');
                    
                    // Make sure any previous animation is stopped
                    stopAnimation();
                    
                    // Start new animation
                    typingAnimation(storyContent);
                }, 10);
            }
        });
    }
    
    // Function to close the modal - consolidated for reuse
    function closeModal() {
        if (modal.classList.contains('visible')) {
            // Stop any ongoing animation first
            stopAnimation();
            
            modal.classList.remove('visible');
            unlockBackgroundScroll();
            
            setTimeout(() => {
                modal.classList.add('hidden');
                typingText.textContent = '';
            }, 300);
        }
    }
    
    // Close modal when clicking the close button
    if (closeButton) {
        closeButton.addEventListener('click', function() {
            closeModal();
        });
    }
    
    // Close modal when clicking outside of the content
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    // Handle escape key press
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('visible')) {
            closeModal();
        }
    });
    
    // Typing animation function with proper cleanup
    function typingAnimation(text) {
        let i = 0;
        typingText.textContent = '';
        const speed = 30; // typing speed in milliseconds
        isTyping = true;
        
        function type() {
            // Only continue if we're still typing (not interrupted)
            if (i < text.length && isTyping) {
                typingText.textContent += text.charAt(i);
                i++;
                
                // Add a slightly longer pause at the end of sentences
                if (text.charAt(i-1) === '.' && i < text.length && text.charAt(i) === '\n') {
                    typingTimeout = setTimeout(type, speed * 10);
                } else {
                    typingTimeout = setTimeout(type, speed);
                }
            }
        }
        
        // Start the typing animation
        type();
    }
}