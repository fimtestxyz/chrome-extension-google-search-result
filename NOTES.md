the code create floating button to export google search result as MD

```js
(function() {
    // 1. Create the Button
    const btn = document.createElement('button');
    btn.id = 'apple-export-md-btn';
    btn.innerHTML = `
        <span class="icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
        </span>
        <span class="text">Export MD</span>
        <span class="shortcut">⌘K</span>
    `;

    // 2. Apple-inspired Styling
    const style = document.createElement('style');
    style.textContent = `
        #apple-export-md-btn {
            position: fixed;
            bottom: 32px;
            right: 32px;
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px 16px;
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(20px) saturate(180%);
            -webkit-backdrop-filter: blur(20px) saturate(180%);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            font-size: 14px;
            font-weight: 500;
            color: #1d1d1f;
            cursor: pointer;
            transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
            user-select: none;
            outline: none;
        }
        #apple-export-md-btn:hover {
            background: rgba(255, 255, 255, 0.85);
            transform: translateY(-2px);
            box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
        }
        #apple-export-md-btn:active {
            transform: translateY(0) scale(0.98);
        }
        #apple-export-md-btn .icon { display: flex; color: #0071e3; }
        #apple-export-md-btn .shortcut {
            background: rgba(0, 0, 0, 0.05);
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 11px;
            color: #86868b;
            font-weight: 600;
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(btn);

    // 3. Logic to Parse Search Results and Export
    function exportToMarkdown() {
        const results = [];
        
        // Handle Standard Search Results
        document.querySelectorAll('div.g, div.tF2Cxc').forEach(el => {
            const titleEl = el.querySelector('h3');
            const linkEl = el.querySelector('a');
            const snippetEl = el.querySelector('.VwiC3b, .kb0aQd, .STHeLc');
            if (titleEl && linkEl) {
                results.push(`### [${titleEl.innerText}](${linkEl.href})\n${snippetEl ? snippetEl.innerText : ''}\n`);
            }
        });

        // Handle News/Card Search Results (like the one you inspected)
        document.querySelectorAll('.m7jPZ, .JJ0HJe').forEach(el => {
            const linkEl = el.querySelector('a.WlydOe');
            const titleEl = el.querySelector('[role="heading"]');
            const timeEl = el.querySelector('.OSrXXb.rbYSKb.LfVVr'); // Updated for publish time
            const sourceEl = el.querySelector('.MgUUmf.NUnG9d');

            if (linkEl && titleEl) {
                const source = sourceEl ? `**${sourceEl.innerText}** | ` : '';
                const time = timeEl ? ` *(${timeEl.innerText})*` : '';
                results.push(`### [${titleEl.innerText}](${linkEl.href})\n${source}${time}\n`);
            }
        });

        const markdownContent = `# Google Search Results\n\n*Generated on ${new Date().toLocaleString()}*\n\n${results.join('\n---\n\n')}`;
        const blob = new Blob([markdownContent], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `search-results-${new Date().getTime()}.md`;
        a.click();
        URL.revokeObjectURL(url);
    }

    // 4. Click Event
    btn.addEventListener('click', exportToMarkdown);

    // 5. Shortcut Logic
    window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            exportToMarkdown();
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => btn.style.transform = '', 150);
        }
    });
})();
```
