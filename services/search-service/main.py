from fastapi import FastAPI
from typing import List, Optional
import os

app = FastAPI(title="Belooga Search Service")
ELASTICSEARCH_HOST = os.getenv("ELASTICSEARCH_HOST", "http://localhost:9200")

# Mocks Elasticsearch Node connectivity since we removed legacy Redux massive data fetching
@app.get("/school/search")
def search_school(q: str):
    # Simulated Elasticsearch match query
    mock_es_cluster = ["Harvard", "Stanford", "MIT", "RMIT Vietnam", "FPT University"]
    results = [s for s in mock_es_cluster if q.lower() in s.lower()]
    return {"hits": results, "took_ms": 12}

@app.get("/location/search")
def search_location(q: str):
    mock_es_cluster = ["Ho Chi Minh City", "New York", "London", "Hanoi", "Tokyo"]
    results = [s for s in mock_es_cluster if q.lower() in s.lower()]
    return {"hits": results, "took_ms": 8}

@app.get("/profile/search")
def search_profile(query: str, location: Optional[str] = None):
    return {
        "results": [
            {"id": "usr-1", "name": "Tony Phantom", "title": "Senior Go Engineer", "location": "Ho Chi Minh City"},
            {"id": "usr-2", "name": "Evelyn Shade", "title": "Acid UI Designer", "location": "New York"}
        ],
        "total_hits": 2,
        "nodes_searched": 3,
        "engine": "Elasticsearch 8.10"
    }
