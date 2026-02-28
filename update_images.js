const fs = require('fs');

const filepath = 'c:/Users/gudim/OneDrive/Desktop/abhi/jvs sip/app.js';
let content = fs.readFileSync(filepath, 'utf8');

const ignore = new Set(['and', 'the', 'for', 'with', 'pure', 'gentle', 'washing', 'original', 'taste', 'magic', 'super', 'solution', 'advanced', 'strong', 'long', 'smooth', 'fresh', 'farm', 'pack', 'of', 'minute', 'india', 'gold', 'white', 'brown']);

content = content.replace(/name:\s*"([^"]+)",\s*\n\s*qty:\s*"([^"]+)",\s*\n\s*image:\s*"[^"]+",/g, (match, name, qty) => {
    const clean_name = name.replace(/[^a-zA-Z\s]/g, '').toLowerCase();
    const words = clean_name.split(/\s+/);
    const keywords = words.filter(w => !ignore.has(w) && w.length > 2);
    let term = keywords.slice(0, 2).join(',');
    if (!term) term = 'grocery';

    // Add realistic dimensions to avoid same image caching, maybe randomness
    const new_url = `https://loremflickr.com/320/320/${term}?random=${Math.floor(Math.random() * 1000)}`;

    return `name: "${name}",\n        qty: "${qty}",\n        image: "${new_url}",`;
});

fs.writeFileSync(filepath, content, 'utf8');
console.log('Images updated successfully');
