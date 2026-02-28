import re

filepath = r'c:\Users\gudim\OneDrive\Desktop\abhi\jvs sip\app.js'
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

def replace_image(match):
    name = match.group(1)
    qty = match.group(2)
    # Extract keywords for image search
    clean_name = re.sub(r'[^a-zA-Z\s]', '', name).lower()
    words = clean_name.split()
    ignore = {'and', 'the', 'for', 'with', 'pure', 'gentle', 'washing', 'original', 'taste', 'magic', 'super', 'solution', 'advanced', 'strong', 'long', 'smooth', 'fresh', 'farm', 'pack', 'of', 'minute'}
    keywords = [w for w in words if w not in ignore and len(w) > 2]
    term = ','.join(keywords[:2])
    if not term:
        term = 'grocery'
    new_url = f'https://loremflickr.com/320/320/{term}'
    return f'name: "{name}",\n        qty: "{qty}",\n        image: "{new_url}",'

# Regex to match name, qty, and image lines
pattern = re.compile(r'name:\s*"([^"]+)",\s*\n\s*qty:\s*"([^"]+)",\s*\n\s*image:\s*"[^"]+",')
new_content = pattern.sub(replace_image, content)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(new_content)
print('Replaced images successfully.')
