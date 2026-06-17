// Background service worker for Chrome Extension
console.log('Google Search Results Exporter: Background script loaded');

// Handle download requests from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'downloadMarkdown') {
        // Data URL approach is more reliable for small-to-medium files in MV3 background scripts
        const content = request.content;
        const filename = request.filename;

        // Encode content to Base64
        const base64Content = btoa(unescape(encodeURIComponent(content)));
        const dataUrl = 'data:text/markdown;base64,' + base64Content;

        chrome.downloads.download({
            url: dataUrl,
            filename: filename,
            saveAs: false
        }, (downloadId) => {
            if (chrome.runtime.lastError) {
                console.error('Download failed:', chrome.runtime.lastError);
            } else {
                console.log('Download started:', downloadId);
            }
        });

        sendResponse({ success: true });
    }
    return true; // Keep channel open for async response
});

// Handle keyboard shortcut command
chrome.commands.onCommand.addListener((command) => {
    if (command === 'export-results') {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs[0]) {
                chrome.tabs.sendMessage(tabs[0].id, { action: 'exportResults' }).catch((error) => {
                    console.log('Could not send message to tab:', error);
                });
            }
        });
    }
});

chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        console.log('Extension installed!');
    }
});