# Backend Server Startup Guide

Backend của dự án này đang được setup theo mô hình Microservices bằng Python (FastAPI). Mỗi một service có một môi trường ảo (`.venv`) riêng biệt quản lý thư viện (dependency) độc lập để chống conflict.

Lý do lỗi `ModuleNotFoundError: No module named 'fastapi'` xảy ra khi chạy `python main.py` là vì bạn đang dùng python global của máy tính, chưa truy cập vào môi trường ảo (`.venv`) của service đó.

## Cách chạy thủ công bằng Terminal
Bạn cần phải gọi đến file `uvicorn.exe` nằm bên trong thư mục `.venv\Scripts\` của từng project.

**1. Khởi động API Gateway (Port 8000):**
Mở một Terminal mới tại thư mục `c:\Dev\Belloga` và chạy:
```powershell
cd api-gateway
.\.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000
```

**2. Khởi động Auth Service (Port 8001):**
Mở một Terminal thứ hai và chạy:
```powershell
cd services\auth-service
.\.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8001
```

---

## 🚀 Cách chạy tự động (Đề xuất)
Để tiết kiệm thời gian, mình đã tạo sẵn một file script có tên `start-backend.ps1` nằm ở thư mục gốc của project (`C:\Dev\Belloga\start-backend.ps1`). 

Mỗi khi cần làm việc, bạn chỉ cần mở PowerShell và gõ:
```powershell
.\start-backend.ps1
```
Script này sẽ tự động mở 2 cửa sổ terminal riêng biệt và chạy song song cả 2 API Gateway và Auth Service ngay lập tức thay vì bạn phải tạo tay nhiều terminal.
