from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import httpx
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Establish connection pool on startup
    app.state.client = httpx.AsyncClient(limits=httpx.Limits(max_keepalive_connections=50, max_connections=100))
    yield
    # Teardown connection pool on exit
    await app.state.client.aclose()

limiter = Limiter(key_func=get_remote_address)
app = FastAPI(title="Beloga API Gateway", lifespan=lifespan)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"], # Restrict to frontend specifically for Security Audit
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SERVICES = {
    "auth": "http://127.0.0.1:8001",
    "cv": "http://127.0.0.1:8002",
    "billing": "http://127.0.0.1:8003",
    "search": "http://127.0.0.1:8005",
}

@app.api_route("/api/{service}/{path:path}", methods=["GET", "POST", "PUT", "DELETE", "PATCH"])
@limiter.limit("30/minute") # Prevent DDoS attacks per security auditor instruction
async def reverse_proxy(request: Request, service: str, path: str):
    if service not in SERVICES:
        return JSONResponse(status_code=404, content={"message": "Service not found"})

    url = f"{SERVICES[service]}/{path}"
    body = await request.body()
    client = request.app.state.client

    try:
        rp_req = client.build_request(
            request.method, url, headers=request.headers.raw, content=body
        )
        response = await client.send(rp_req, stream=False)
        return JSONResponse(
            status_code=response.status_code,
            content=response.json() if response.content else None,
            headers=dict(response.headers)
        )
    except httpx.ConnectError:
        return JSONResponse(status_code=503, content={"message": f"{service} is unavailable"})
