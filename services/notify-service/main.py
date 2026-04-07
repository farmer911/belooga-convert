from fastapi import FastAPI, WebSocket, WebSocketDisconnect
import json

app = FastAPI(title="Belooga Notification Service")

class ConnectionManager:
    def __init__(self):
        self.active_connections: dict[str, WebSocket] = {}

    async def connect(self, websocket: WebSocket, user_id: str):
        await websocket.accept()
        self.active_connections[user_id] = websocket

    def disconnect(self, user_id: str):
        if user_id in self.active_connections:
            del self.active_connections[user_id]

    async def send_personal_message(self, message: str, user_id: str):
        if user_id in self.active_connections:
            await self.active_connections[user_id].send_text(message)

manager = ConnectionManager()

@app.websocket("/ws/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: str):
    await manager.connect(websocket, user_id)
    try:
        while True:
            data = await websocket.receive_text()
            # Handle client ACKs or ping-pongs if needed
    except WebSocketDisconnect:
        manager.disconnect(user_id)

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "notify-service", "active_sockets": len(manager.active_connections)}
