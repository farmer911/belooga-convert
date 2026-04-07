from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from langchain_openai import ChatOpenAI
from langchain.prompts import PromptTemplate
import asyncio
import os

app = FastAPI(title="Belooga Chatbot Service")

# Setup LangChain Model (assuming OPENAI_API_KEY is an env variable)
# llm = ChatOpenAI(model="gpt-4o-mini", streaming=True)

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "chatbot-service"}

async def mock_llm_stream(prompt: str):
    """Fallback generator simulating an async LLM stream using Server-Sent Events"""
    response_words = f"This is a mocked stream response to your prompt: '{prompt}'. In production, this connects to LangChain astream().".split(" ")
    for word in response_words:
        yield f"data: {word} \n\n"
        await asyncio.sleep(0.1)
    yield "data: [DONE]\n\n"

@app.get("/chat/stream")
async def chat_stream(q: str):
    # In production: return StreamingResponse(llm.astream(q), media_type="text/event-stream")
    return StreamingResponse(mock_llm_stream(q), media_type="text/event-stream")
