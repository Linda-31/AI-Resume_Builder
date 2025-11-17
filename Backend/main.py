from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from pydantic import BaseModel, HttpUrl
from dotenv import load_dotenv
import os
from pydantic_ai import Agent
import httpx
import asyncio

load_dotenv()

os.environ["OPENAI_API_KEY"] = os.getenv("OPENAI_API_KEY")
REPLICATE_API_TOKEN = os.getenv("REPLICATE_API_TOKEN")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ExperienceItem(BaseModel):
    role: str
    company: str
    start_date: str
    end_date: str
    description: str
    leadrole: str
    leadcompany: str
    leaddescription: str
    leadstart_date: str
    leadend_date: str
   


class EducationItem(BaseModel):
    degree: str
    institution: str
    start_date: str
    end_date: str
    secdegree: str
    secinstitution: str
    secstart_date: str
    secend_date: str


class ResumeSchema(BaseModel):
    name: str
    job_role: str
    email: str
    phone: str
    address: str
    skills: List[str]
    summary: str
    languages: List[str]
    hobbies: List[str] 
    experience: List[ExperienceItem]
    education: List[EducationItem]
    profile_picture_url: HttpUrl = None


class GenerateRequest(BaseModel):
    job_role: str
    skills: List[str]


agent = Agent("gpt-3.5-turbo")


async def generate_headshot(prompt: str) -> str:
    replicate_url = "https://api.replicate.com/v1/predictions"
    headers = {
        "Authorization": f"Token {REPLICATE_API_TOKEN}",
        "Content-Type": "application/json",
    }

    payload = {
        "version": "ac732df83cea7fff18b8472768c88ad041fa750ff7682a21affe81863cbe77e4",
        "input": {
            "prompt": prompt,
            "num_outputs": 1,
            "style": "professional headshot"
        },
    }

    async with httpx.AsyncClient() as client:
        try:
            resp = await client.post(replicate_url, headers=headers, json=payload)
            resp.raise_for_status()
            data = resp.json()
            prediction_id = data.get("id")

            for _ in range(15):
                status_resp = await client.get(f"{replicate_url}/{prediction_id}", headers=headers)
                status_resp.raise_for_status()
                status_data = status_resp.json()
                status = status_data.get("status")

                if status == "succeeded":
                    output = status_data.get("output")
                    if isinstance(output, list) and output:
                        return output[0]
                    return None
                elif status == "failed":
                    print("Replicate prediction failed.")
                    return None

                await asyncio.sleep(1)

        except Exception as e:
            print("Error generating headshot:", e)
            return None

    return None


@app.post("/api/generate_resume", response_model=ResumeSchema)
async def generate_resume(req: GenerateRequest):
    try:
        prompt = f"""
Generate a structured resume for the role of "{req.job_role}".
Include a professional summary, skills, languages, hobbies, contact information (email, phone, address), relevant work experience, and education history.
Skills: {", ".join(req.skills)}.
Please respond with JSON strictly matching this schema:
{ResumeSchema.schema_json(indent=2)}
Only return JSON — no markdown or explanations.
"""

        run_result = await agent.run(
            prompt,
            output_type=ResumeSchema,
            model_settings={"temperature": 0.7, "max_tokens": 1000}
        )
        resume_obj = run_result.output

        headshot_prompt = f"Professional headshot of {resume_obj.name or req.job_role}"
        profile_picture_url = await generate_headshot(headshot_prompt)
        resume_obj.profile_picture_url = profile_picture_url

        return resume_obj

    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Resume generation failed: {type(e).__name__} – {e}"
        )
