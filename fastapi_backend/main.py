"""
FastAPI backend for the Restaurant AI Agent.
Wraps the existing LangGraph agent for HTTP API access.
"""
import sys
import os

# Add parent directory to path for imports
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, Dict, Any, List
import json

from agent import RestaurantAgent
from tools import load_menu

app = FastAPI(title="Restaurant AI Agent API", version="1.0.0")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize the agent
agent = RestaurantAgent()
MENU = load_menu()


class QueryRequest(BaseModel):
    query: str
    force_fail_take_order: Optional[bool] = False
    force_fail_cook: Optional[bool] = False
    force_fail_serve: Optional[bool] = False
    invalid_order_attempts: Optional[int] = 0
    take_order_retry_count: Optional[int] = 0
    cook_retry_count: Optional[int] = 0
    serve_retry_count: Optional[int] = 0


class QueryResponse(BaseModel):
    response: str
    state: Dict[str, Any]
    order_items: List[Dict[str, Any]]


class MenuResponse(BaseModel):
    menu: Dict[str, List[Dict[str, Any]]]


@app.get("/")
async def root():
    return {"message": "Restaurant AI Agent API", "version": "1.0.0"}


@app.get("/health")
async def health_check():
    return {"status": "healthy"}


@app.get("/api/menu", response_model=MenuResponse)
async def get_menu():
    """Get the full restaurant menu"""
    return {"menu": MENU}


@app.get("/api/menu/display")
async def get_menu_display():
    """Get formatted menu display string"""
    return {"display": agent.get_menu_display()}


@app.post("/api/query", response_model=QueryResponse)
async def process_query(request: QueryRequest):
    """
    Process a user query through the restaurant agent.

    Returns the LLM response and the final state of the conversation.
    """
    try:
        result = agent.process_query(
            user_query=request.query,
            force_fail_take_order=request.force_fail_take_order,
            force_fail_cook=request.force_fail_cook,
            force_fail_serve=request.force_fail_serve,
            invalid_order_attempts=request.invalid_order_attempts,
            take_order_retry_count=request.take_order_retry_count,
            cook_retry_count=request.cook_retry_count,
            serve_retry_count=request.serve_retry_count,
        )

        return QueryResponse(
            response=result["response"],
            state=result["state"],
            order_items=result["state"].get("order_items", [])
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/reset")
async def reset_conversation():
    """Reset the conversation state (creates a new agent instance)"""
    global agent
    agent = RestaurantAgent()
    return {"message": "Conversation reset successfully", "menu_display": agent.get_menu_display()}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)