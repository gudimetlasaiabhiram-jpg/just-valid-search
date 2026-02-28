from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import time
import json
import os

DB_PATH = os.path.join(os.path.dirname(__file__), 'price_cache.db')
CACHE_TTL = 300  # seconds

app = Flask(__name__)
CORS(app)

def init_db():
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    cur.execute('''
    CREATE TABLE IF NOT EXISTS cache (
        query TEXT PRIMARY KEY,
        response TEXT,
        timestamp INTEGER
    )
    ''')
    conn.commit()
    conn.close()

init_db()

# Simple server-side mock data (small subset). Replace these with real scrapers later.
MOCK_DATA = [
    {
        'id': 1,
        'name': 'Amul Taaza Toned Fresh Milk',
        'qty': '500 ml',
        'image': '',
        'tags': ['milk', 'dairy'],
        'markets': [
            {'id': 'swiggy', 'name': 'Swiggy', 'price': 27, 'time': 10},
            {'id': 'blinkit', 'name': 'Blinkit', 'price': 26, 'time': 12},
            {'id': 'bigbasket', 'name': 'BigBasket', 'price': 28, 'time': 20}
        ]
    },
    {
        'id': 2,
        'name': 'Harvest Gold White Bread',
        'qty': '400 g',
        'image': '',
        'tags': ['bread', 'bakery'],
        'markets': [
            {'id': 'swiggy', 'name': 'Swiggy', 'price': 40, 'time': 15},
            {'id': 'blinkit', 'name': 'Blinkit', 'price': 38, 'time': 11},
            {'id': 'bigbasket', 'name': 'BigBasket', 'price': 39, 'time': 22}
        ]
    },
    {
        'id': 3,
        'name': 'Farm Fresh Brown Eggs',
        'qty': 'Pack of 6',
        'image': '',
        'tags': ['eggs', 'poultry'],
        'markets': [
            {'id': 'swiggy', 'name': 'Swiggy', 'price': 55, 'time': 12},
            {'id': 'blinkit', 'name': 'Blinkit', 'price': 52, 'time': 14},
            {'id': 'bigbasket', 'name': 'BigBasket', 'price': 56, 'time': 30}
        ]
    }
]

def search_mock(query):
    q = query.lower()
    results = []
    for p in MOCK_DATA:
        if q in p['name'].lower() or any(q in t for t in p.get('tags', [])):
            results.append(p)
    return results

def get_cached(query):
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    cur.execute('SELECT response, timestamp FROM cache WHERE query = ?', (query,))
    row = cur.fetchone()
    conn.close()
    if not row:
        return None
    resp_text, ts = row
    if time.time() - ts > CACHE_TTL:
        return None
    return json.loads(resp_text)

def set_cache(query, data):
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    cur.execute('REPLACE INTO cache (query, response, timestamp) VALUES (?, ?, ?)',
                (query, json.dumps(data), int(time.time())))
    conn.commit()
    conn.close()

@app.route('/api/compare')
def compare():
    q = request.args.get('q', '').strip()
    if not q:
        return jsonify({'error': 'missing query parameter q'}), 400

    # Check cache
    cached = get_cached(q)
    if cached is not None:
        return jsonify(cached)

    # TODO: replace search_mock with actual scrapers that fetch Blinkit/Swiggy/BigBasket.
    results = search_mock(q)

    set_cache(q, results)
    return jsonify(results)

@app.route('/')
def index():
    return jsonify({'status': 'ok', 'message': 'Price compare backend running'})

if __name__ == '__main__':
    import os
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('FLASK_DEBUG', '0') == '1'
    app.run(host='0.0.0.0', port=port, debug=debug)
