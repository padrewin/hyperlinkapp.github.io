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
    
// Enhanced typing animation function with auto-scrolling and typing mistakes
function typingAnimation(text) {
    let i = 0;
    let typedSoFar = '';             // Holds everything typed so far
    typingText.innerHTML = '';
    const speed = 40;               // constant interval for each character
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
    
    /*
      1) Split the text into sentences.
      2) For each sentence, pick a random chance (e.g. 25%) to have a single typo.
      3) If triggered, pick a word to mistype (avoid too-short words).
      4) Record that in a Map as:
         typoMap.set(wordPosition, { typo, original, length: typo.length })
         so we know where to do the mistake.
    */

    const sentences = text.split(/(?<=[.!?])\s+/);
    const typoMap = new Map();

    sentences.forEach((sentence) => {
        if (sentence.length < 8) return; // skip very short sentences
        
        const sentenceStart = text.indexOf(sentence);
        if (sentenceStart === -1) return;
        
        // Probability that this sentence will contain 1 typo
        if (Math.random() < 0.9) {  // e.g. 25% chance
            // Split sentence into words
            const words = sentence.split(/\s+/);
            if (words.length < 3) return; // skip short sentences

            // Pick a random word (avoid the first or last to be less jarring)
            const wordIndex = Math.floor(Math.random() * (words.length - 2)) + 1;
            const word = words[wordIndex];
            
            if (word.length < 4) return; // skip short words for typos

            // Find where that word is in the full text
            const wordStart = text.indexOf(word, sentenceStart);
            if (wordStart === -1) return;

            // Create the actual mistaken version of that word
            const typoType = Math.floor(Math.random() * 3);
            let typo = '';
            let correction = '';
            
            if (typoType === 0) {
                // Swap two adjacent letters
                const pos = Math.floor(Math.random() * (word.length - 2)) + 1;
                typo = word.substring(0, pos) + word.charAt(pos + 1) + word.charAt(pos) + word.substring(pos + 2);
                correction = word;
            } else if (typoType === 1) {
                // Add an extra letter
                const pos = Math.floor(Math.random() * (word.length - 1)) + 1;
                const extraLetter = word.charAt(pos);
                typo = word.substring(0, pos) + extraLetter + word.substring(pos);
                correction = word;
            } else {
                // Mistyped letter (pick adjacent keyboard key)
                const pos = Math.floor(Math.random() * (word.length - 1)) + 1;
                const nearby = getAdjacentKey(word.charAt(pos).toLowerCase());
                typo = word.substring(0, pos) + nearby + word.substring(pos + 1);
                correction = word;
            }

            // Store the info in our map
            typoMap.set(wordStart, {
                typo,
                original: correction,
                length: typo.length
            });
        }
    });

    // Helper function to get an adjacent key on a QWERTY keyboard
    function getAdjacentKey(letter) {
        const keyboard = {
            'q': ['w', 'a'],
            'w': ['q', 'e', 's'],
            'e': ['w', 'r', 'd'],
            'r': ['e', 't', 'f'],
            't': ['r', 'y', 'g'],
            'y': ['t', 'u', 'h'],
            'u': ['y', 'i', 'j'],
            'i': ['u', 'o', 'k'],
            'o': ['i', 'p', 'l'],
            'p': ['o', '['],
            'a': ['q', 's', 'z'],
            's': ['w', 'a', 'd', 'x'],
            'd': ['e', 's', 'f', 'c'],
            'f': ['r', 'd', 'g', 'v'],
            'g': ['t', 'f', 'h', 'b'],
            'h': ['y', 'g', 'j', 'n'],
            'j': ['u', 'h', 'k', 'm'],
            'k': ['i', 'j', 'l'],
            'l': ['o', 'k', ';'],
            'z': ['a', 'x'],
            'x': ['z', 's', 'c'],
            'c': ['x', 'd', 'v'],
            'v': ['c', 'f', 'b'],
            'b': ['v', 'g', 'n'],
            'n': ['b', 'h', 'm'],
            'm': ['n', 'j']
        };
        
        if (keyboard[letter]) {
            const options = keyboard[letter];
            return options[Math.floor(Math.random() * options.length)];
        }
        
        return letter; // fallback if not found
    }

    /*
     The main type() loop.
     Each time we type one character from the original text (HTML tags typed at once).
     If we detect we are at a “typo start,” we call a special function that:
       - types the entire “wrong” word, one character at a time
       - then schedules its deletion, letter by letter
       - then types the corrected word
       - then picks up where we left off
     */
    function type() {
        if (i < text.length && isTyping) {
            // Check if this position starts a planned typo
            if (typoMap.has(i)) {
                const { typo, original, length } = typoMap.get(i);

                // Type the “wrong” word letter by letter
                typeTypoCharacters(typo, 0, original, length);
                return; // we do not proceed in the normal path
            }

            // If we're at the beginning of an HTML tag, type the whole tag at once
            if (text.charAt(i) === '<') {
                const tagEnd = text.indexOf('>', i);
                if (tagEnd !== -1) {
                    typedSoFar += text.substring(i, tagEnd + 1);
                    updateDisplay(typedSoFar);
                    i = tagEnd + 1;
                    
                    scrollToBottom();
                    typingTimeout = setTimeout(type, speed);
                    return;
                }
            }

            // Normal character typed out
            typedSoFar += text.charAt(i);
            updateDisplay(typedSoFar);
            i++;

            // Scroll every few characters
            if (i % 3 === 0) {
                scrollToBottom();
            }

            typingTimeout = setTimeout(type, speed);
        }
        else if (isTyping) {
            // Done typing
            scrollToBottom();
        }
    }

    // Type the mistaken word letter by letter
    function typeTypoCharacters(typo, index, original, typoLength) {
        if (index < typo.length && isTyping) {
            typedSoFar += typo.charAt(index);
            updateDisplay(typedSoFar);
            if (index % 3 === 0) scrollToBottom();

            typingTimeout = setTimeout(() => {
                typeTypoCharacters(typo, index + 1, original, typoLength);
            }, speed);
        }
        else if (isTyping) {
            // Once the entire “wrong” word is typed out, schedule a pause,
            // then remove it letter by letter
            typingTimeout = setTimeout(() => {
                removeTypoCharacters(typoLength, original);
            }, speed * 10);
        }
    }

    // Remove the typed (wrong) word one character at a time
    function removeTypoCharacters(count, original) {
        if (count > 0 && isTyping) {
            typedSoFar = typedSoFar.slice(0, -1);
            updateDisplay(typedSoFar);
            scrollToBottom();

            typingTimeout = setTimeout(() => {
                removeTypoCharacters(count - 1, original);
            }, speed * 0.7);
        }
        else if (isTyping) {
            // Now type the correct word letter by letter
            typingTimeout = setTimeout(() => {
                typeCorrectionCharacters(original, 0);
            }, speed * 1.5);
        }
    }

    // Type the correct word letter by letter
    function typeCorrectionCharacters(word, index) {
        if (index < word.length && isTyping) {
            typedSoFar += word.charAt(index);
            updateDisplay(typedSoFar);
            if (index % 3 === 0) scrollToBottom();

            typingTimeout = setTimeout(() => {
                typeCorrectionCharacters(word, index + 1);
            }, speed);
        }
        else if (isTyping) {
            // Done correcting. Move our main pointer forward beyond the corrected word
            i += word.length;
            // Resume the normal typing loop
            typingTimeout = setTimeout(type, speed * 1.5);
        }
    }

    // Show typed text plus a caret
    function updateDisplay(content) {
        typingText.innerHTML = content + '<span class=\"typing-caret\"></span>';
    }

    // Start typing after a tiny delay
    setTimeout(() => {
        type();
    }, 100);
}
}