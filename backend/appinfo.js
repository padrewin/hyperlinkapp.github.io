document.addEventListener("DOMContentLoaded", async function () {
    const repo = "padrewin/Hyperlink"; // Change this if needed
    const apiUrl = `https://api.github.com/repos/${repo}/releases/latest`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("GitHub API request failed");

        const data = await response.json();
        const latestVersion = data.tag_name.replace(/^v/, ""); // Remove "v" if present
        const asset = data.assets.find(asset => asset.name.endsWith(".dmg")); // Find DMG file
        const downloadUrl = asset ? asset.browser_download_url : null;
        const fileSizeMB = asset ? (asset.size / (1024 * 1024)).toFixed(2) + " MB" : "Unknown"; // Convert size to MB

        //console.log(`✅ Latest Version: v${latestVersion}`);
        //console.log(`📦 File Size: ${fileSizeMB}`);

        // Update version in the header
        const headerVersion = document.getElementById("header-version");
        if (headerVersion) {
            headerVersion.textContent = `v${latestVersion}`;
        }

        // Update version in the download section
        const versionText = document.getElementById("latest-version");
        if (versionText) {
            versionText.textContent = `v${latestVersion}`;
        }

        // Update file size
        const sizeText = document.getElementById("app-size");
        if (sizeText) {
            sizeText.textContent = fileSizeMB;
        }

        // Update the download button with the latest DMG URL
        const downloadButton = document.getElementById("download-link");
        if (downloadButton && downloadUrl) {
            downloadButton.href = downloadUrl;
        }

    } catch (error) {
        console.error("❌ Error fetching GitHub release:", error);
    }
});
