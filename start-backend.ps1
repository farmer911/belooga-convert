Write-Host "Starting API Gateway on Port 8000..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd .\api-gateway\; .\.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000"

Write-Host "Starting Auth Service on Port 8001..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd .\services\auth-service\; .\.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8001"

Write-Host "Starting CV Service on Port 8002..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd .\services\cv-service\; .\.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8002"

Write-Host "Backend services are initializing in separate windows!" -ForegroundColor Cyan
