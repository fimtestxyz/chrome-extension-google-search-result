document.addEventListener('DOMContentLoaded', async () => {
    const exportBtn = document.getElementById('exportBtn');
    const showButtonToggle = document.getElementById('showButton');
    const adaptiveVisibilityToggle = document.getElementById('adaptiveVisibility');

    // Load current settings
    chrome.storage.sync.get(['showButton', 'buttonVisibility'], (result) => {
        showButtonToggle.checked = result.showButton !== false; // Default to true
        adaptiveVisibilityToggle.checked = result.buttonVisibility === 'scroll';
    });

    // Export results
    exportBtn.addEventListener('click', async () => {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        if (!tab.url.includes('google.com')) {
            alert('Please go to a Google Search page first.');
            return;
        }

        chrome.tabs.sendMessage(tab.id, { action: 'exportResults' }, (response) => {
            if (chrome.runtime.lastError) {
                alert('Could not communicate with the page. Try refreshing the page.');
            } else {
                exportBtn.textContent = 'Exporting...';
                setTimeout(() => {
                    exportBtn.innerHTML = `
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                        Export Now
                    `;
                }, 1500);
            }
        });
    });

    // Save settings
    showButtonToggle.addEventListener('change', () => {
        chrome.storage.sync.set({ showButton: showButtonToggle.checked });
    });

    adaptiveVisibilityToggle.addEventListener('change', () => {
        const visibility = adaptiveVisibilityToggle.checked ? 'scroll' : 'always';
        chrome.storage.sync.set({ buttonVisibility: visibility });
    });
});