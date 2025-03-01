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
        
        // Debug and fix sponsor link visibility
        const sponsorLink = document.querySelector('.sponsor-link');
        if (sponsorLink) {
            console.log('Theme updated to:', isDark ? 'dark' : 'light');
            console.log('Sponsor link visibility before fix:', {
                display: getComputedStyle(sponsorLink).display,
                visibility: getComputedStyle(sponsorLink).visibility,
                opacity: getComputedStyle(sponsorLink).opacity
            });
            
            // Make the sponsor link visible without changing its appearance
            // Only apply these if the element is currently invisible
            if (getComputedStyle(sponsorLink).display === 'none' || 
                getComputedStyle(sponsorLink).visibility === 'hidden' || 
                getComputedStyle(sponsorLink).opacity === '0') {
                
                sponsorLink.style.display = '';  // Remove any 'display: none'
                sponsorLink.style.visibility = 'visible';
                sponsorLink.style.opacity = '1';
                
                // Don't change the fill color or other styling
            }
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

// Add this to your initStoryModal function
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
    
    Welcome to a new way of experiencing your <i class="fa-brands fa-apple"></i>Mac.`;
    
    // Calculate optimal modal size based on screen dimensions and content
    function calculateOptimalModalSize() {
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const modalContent = modal.querySelector('.modal-content');
        
        // Determine if we're on mobile, tablet, or desktop
        if (viewportWidth < 768 || viewportHeight < 600) {
            // Mobile or small screen: compact size
            modalContent.style.maxHeight = `${Math.min(450, viewportHeight * 0.8)}px`;
        } else if (viewportWidth < 1024) {
            // Tablet: medium size
            modalContent.style.maxHeight = `${Math.min(550, viewportHeight * 0.85)}px`;
        } else {
            // Desktop: prioritize height expansion rather than width
            // Calculate approximate text height based on narrower width (around 40-45 chars per line)
            const textLength = storyContent.length;
            const lines = textLength / 40; // Fewer chars per line with narrower width
            const textHeight = lines * 35; // Rough pixel height per line with spacing
            
            // Set height based on content with some padding
            const contentHeight = textHeight + 150; // 150px for padding, header, etc.
            const maxHeight = Math.min(contentHeight, viewportHeight * 0.9);
            
            // Force narrower width by setting a max-width inline
            modalContent.style.maxWidth = viewportWidth >= 1440 ? '500px' : '480px';
            modalContent.style.maxHeight = `${maxHeight}px`;
        }
    }
    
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
                    calculateOptimalModalSize();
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
    
    // Update modal size on window resize
    window.addEventListener('resize', function() {
        if (!modal.classList.contains('hidden')) {
            calculateOptimalModalSize();
        }
    });
    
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
    
// Enhanced typing animation function with auto-scrolling
function typingAnimation(text) {
    let i = 0;
    typingText.innerHTML = ''; // Use innerHTML instead of textContent
    const speed = 30; // typing speed in milliseconds
    isTyping = true;
    
    // Variables to track user scrolling
    let userScrolled = false;
    let autoScrollPaused = false;
    const modalBody = document.querySelector('.modal-body');
    
    // Add scroll event listener to detect manual user scrolling
    modalBody.addEventListener('scroll', function() {
        // Calculate if we're not at the bottom
        const isAtBottom = modalBody.scrollHeight - modalBody.scrollTop <= modalBody.clientHeight + 50;
        
        // If not typing or already at the bottom, ignore
        if (!isTyping) return;
        
        // User has scrolled away from bottom - pause auto-scroll
        if (!isAtBottom && !autoScrollPaused) {
            userScrolled = true;
            autoScrollPaused = true;
        }
        
        // User has scrolled back to bottom - resume auto-scroll
        if (isAtBottom && autoScrollPaused) {
            userScrolled = false;
            autoScrollPaused = false;
        }
    }, { passive: true });
    
    // Function to scroll to the bottom smoothly
    function scrollToBottom() {
        if (userScrolled) return; // Don't auto-scroll if user has manually scrolled
        
        modalBody.scrollTo({
            top: modalBody.scrollHeight,
            behavior: 'smooth'
        });
    }
    
    function type() {
        // Only continue if we're still typing (not interrupted)
        if (i < text.length && isTyping) {
            // Check if we're at the beginning of an HTML tag
            if (text.charAt(i) === '<') {
                // Find the end of the tag
                const tagEnd = text.indexOf('>', i);
                if (tagEnd !== -1) {
                    // Add the entire tag at once
                    typingText.innerHTML += text.substring(i, tagEnd + 1);
                    i = tagEnd + 1;
                    
                    // Scroll to show the latest text
                    scrollToBottom();
                    
                    typingTimeout = setTimeout(type, 0); // Continue immediately
                    return;
                }
            }
            
            // Normal character, add it
            typingText.innerHTML += text.charAt(i);
            i++;
            
            // Scroll at appropriate intervals (not every character to avoid jerky movement)
            if (i % 3 === 0) {
                scrollToBottom();
            }
            
            // Add a slightly longer pause at the end of sentences
            if (text.charAt(i-1) === '.' && i < text.length && text.charAt(i) === '\n') {
                typingTimeout = setTimeout(type, speed * 10);
            } else {
                typingTimeout = setTimeout(type, speed);
            }
        } else if (isTyping) {
            // Typing is complete, final scroll to bottom
            scrollToBottom();
        }
    }
    
    // Start the typing animation after a small delay to ensure the modal is fully visible
    setTimeout(() => {
        type();
    }, 100);
}
}