from fastapi import FastAPI
from pydantic import BaseModel
import uvicorn

app = FastAPI()

class GenerateFeatureRequest(BaseModel):
    description: str

class GenerateFeatureResponse(BaseModel):
    title: str
    actionType: str
    description: str

@app.post("/api/generate_feature", response_model=GenerateFeatureResponse)
async def generate_feature(request: GenerateFeatureRequest):
    # Mocking Gemini API
    return GenerateFeatureResponse(
        title="Mocked Gemini Feature",
        actionType="Action",
        description=f"Generated from: {request.description}. Takes [2d6 DAMAGE]."
    )

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8001, reload=True)
