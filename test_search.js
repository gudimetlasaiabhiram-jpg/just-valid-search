const fs = require('fs');
const jsdom = require('jsdom');
const { JSDOM } = jsdom;
const html = fs.readFileSync('index.html', 'utf8');

const virtualConsole = new jsdom.VirtualConsole();
virtualConsole.sendTo(console);

const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    resources: 'usable',
    virtualConsole
});

dom.window.addEventListener('load', () => {
    try {
        const searchInput = dom.window.document.getElementById('searchInput');
        searchInput.value = 'milk';
        searchInput.dispatchEvent(new dom.window.Event('input'));
        
        setTimeout(() => {
            console.log("Search handled. Initial results shown:", Array.from(dom.window.document.querySelectorAll('.product-card')).length);
        }, 1000); // Wait for the 600ms fake delay in app.js
    } catch(err) {
        console.error('JS Error triggering search:', err);
    }
});
