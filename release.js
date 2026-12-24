const PLATFORMS = ["Windows", "Linux", "macOS"];

function detectPlatform() {
    const agent = navigator.userAgent;
    if (/Android|iPhone|iPad/.test(agent)) {
        return null;
    }
    if (/Windows/.test(agent)) {
        return "Windows";
    }
    if (/Mac OS X/.test(agent)) {
        return "macOS";
    }
    return /Linux/.test(agent) ? "Linux" : null;
}

async function showRelease() {
    const response = await fetch("https://api.github.com/repos/Quark-Engine/QuarkEngine/releases?per_page=10");
    if (!response.ok) {
        return;
    }
    const releases = await response.json();
    const release = releases.find((item) => !item.draft && item.assets.length > 0);
    if (!release) {
        return;
    }
    const current = detectPlatform();
    for (const platform of PLATFORMS) {
        const asset = release.assets.find((item) => item.name === `QuarkEngine-${platform}.zip`);
        const link = document.getElementById(`build-${platform}`);
        if (!asset || !link) {
            continue;
        }
        link.href = asset.browser_download_url;
        link.querySelector("span").textContent = `${Math.round(asset.size / 1048576)} MB`;
        const button = document.getElementById("download");
        if (platform === current && button) {
            button.href = asset.browser_download_url;
            button.textContent = `Download for ${platform}`;
        }
    }
    const date = new Date(release.published_at).toLocaleDateString("en", { day: "numeric", month: "long", year: "numeric" });
    document.getElementById("version").textContent = `Latest version: ${release.tag_name}, ${date}.`;
}

showRelease().catch(() => {});
