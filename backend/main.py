from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import os
import replicate
from dotenv import load_dotenv

load_dotenv()

token = os.getenv("REPLICATE_API_TOKEN")
if not token:
    raise RuntimeError("REPLICATE_API_TOKEN missing")

os.environ["REPLICATE_API_TOKEN"] = token

app = FastAPI()


class ImagePrompt(BaseModel):
    prompt: str

@app.post("/generate-image")
def generate_image(data: ImagePrompt):
    if not data.prompt.strip():
        raise HTTPException(status_code=400, detail="Prompt is empty")

    try:
        output = replicate.run(
            "black-forest-labs/flux-schnell",
            input={"prompt": data.prompt}
        )

        image_url = str(output[0]) 
        print("Generated image URL:", image_url, type(image_url))

        return {
            "imageUrl": image_url
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
