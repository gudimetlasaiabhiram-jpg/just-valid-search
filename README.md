# GroceryCompare (Prototype)

Quick prototype that compares grocery product prices across marketplaces.

Backend (Python/Flask):
- Endpoint: `/api/compare?q=...` — returns JSON array of matching products and market prices.
- Uses a small mock dataset and an SQLite cache (TTL 5 minutes). Replace the mock search with real scrapers or APIs later.

Setup

1. Create a virtual environment and install dependencies:

```bash
python -m venv venv
venv\Scripts\activate    # Windows
pip install -r requirements.txt
```

2. Run the backend:

```bash
python server.py
```

3. Serve the frontend (recommended) from the project root so the app can fetch the backend. In a second terminal:

```bash
# from the project folder
python -m http.server 8000
```

Open `http://localhost:8000/index.html` in your browser. The frontend is configured to contact the backend at `http://localhost:5000`.

Notes
- The backend currently returns mock results. To provide real-time data, implement scrapers (or use official APIs) for Swiggy Instamart, Blinkit, and BigBasket and replace `search_mock` in `server.py`.
- Respect each retailer's terms of service when scraping.