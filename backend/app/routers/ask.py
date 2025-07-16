# backend/app/routers/ask.py
import os
import openai
from fastapi import APIRouter, Query
from pydantic import BaseModel

router = APIRouter()

# Load OpenAI API key from environment or .env
openai.api_key = os.getenv("OPENAI_API_KEY", "YOUR_OPENAI_API_KEY")

class AskResponse(BaseModel):
    answer: str

@router.get("/ask", response_model=AskResponse)
def ask(question: str = Query(..., min_length=1, description="The question to ask the AI")):
    """
    Ask a question to the AI assistant. Returns a chatbot-style answer.
    """
    try:
        # Call OpenAI ChatCompletion
        completion = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": question}],
            max_tokens=150,
            n=1,
            temperature=0.7,
        )
        answer = completion.choices[0].message.content.strip()
    except Exception as e:
        answer = f"Error: {str(e)}"
    return AskResponse(answer=answer)
