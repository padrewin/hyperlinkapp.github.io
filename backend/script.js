document.addEventListener('DOMContentLoaded', async function() {
    console.clear();

    const totalDownloadsPromise = getTotalDownloads();
    totalDownloadsPromise.then(showTotalDownloads);

    const spinnerFrames = ['|', '/', '-', '\\'];
    let frameIndex = 0;

    const spinnerInterval = setInterval(() => {
        console.clear();
        console.log(
            '%cHold on, preparing something special... ' + spinnerFrames[frameIndex % spinnerFrames.length],
            'color: #e8a4fde6; background-color: #1c1917; font-size: 16px; padding: 5px; font-family: monospace;'
        );
        frameIndex++;
    }, 150);

    setTimeout(() => {
        clearInterval(spinnerInterval);
        console.clear();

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
            'text-align: center', 
            'display: block', 
            'width: 100%'    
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

        totalDownloadsPromise.then(total => {
            if (total !== null) {
                console.log(
                    '%c' + centerText(`⬇️ Overall downloads: ${total}`, 40),
                    'font-size: 16px; color: #00ff00;'
                );
            } else {
                console.log('%c' + centerText('Could not retrieve download stats'), 
                    'font-size: 16px; color: #fb923c;');
            }

            console.log('%c' + centerText('✨ ✨ ✨', 40), 'font-size: 16px; color: #fb923c;');
        });
        
        // Header scroll effect
        const header = document.getElementById('header');
        function handleScroll() {
            if (window.scrollY > 10) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        
        // Download button functionality
        const downloadButton = document.querySelector('.download-button');
        if (downloadButton) {
            downloadButton.addEventListener('click', function(e) {
                console.log('Download initiated');
                downloadButton.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    downloadButton.style.transform = '';
                }, 150);
            });
        }
        
        // Initialize the story modal functionality
        initStoryModal();

    }, 3000); 
});

/**
 * Show the download count in the open-source note.
 * The text stays hidden if the count is unavailable.
 */
function showTotalDownloads(total) {
    const note = document.getElementById('trusted-by');
    const count = document.getElementById('total-downloads');
    if (!note || !count || !total) return;
    count.textContent = `${total.toLocaleString('en-US')} users`;
    note.hidden = false;
}

/**
 * Fetch total app downloads (DMG + ZIP) from GitHub repository.
 * Other assets, like appcast.xml, are update checks and don't count.
 */
async function getTotalDownloads() {
    try {
        const response = await fetch('https://api.github.com/repos/padrewin/Hyperlink/releases?per_page=100');
        if (!response.ok) {
            throw new Error("Couldn''t fetch GitHub status. Status: " + response.status);
        }
        const releases = await response.json();
        let totalDownloads = 0;
        for (const release of releases) {
            for (const asset of release.assets) {
                if (/\.(dmg|zip)$/i.test(asset.name)) {
                    totalDownloads += asset.download_count;
                }
            }
        }
        return totalDownloads;
    } catch (e) {
        console.error('Error getting total number of downloads:', e);
        return null;
    }
}