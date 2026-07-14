import json

from langchain_core.messages import HumanMessage
from app.ai.gemini_client import llm


def extract_interaction(user_input: str):

    prompt = f"""
You are an AI assistant for a pharmaceutical CRM system.

Your task is to analyze a medical representative's interaction message
and extract structured CRM information.

Return ONLY valid JSON. Do not add explanations or markdown.

Extract these fields:

- doctor_name
- hospital
- discussion
- medicines
- follow_up
- summary

Rules:
- If a field is not available, return an empty string.
- doctor_name should contain the doctor's name.
- hospital should contain hospital/clinic name if mentioned.
- discussion should contain the main conversation points.
- medicines should contain medicine/product names mentioned.
- follow_up should contain future action, date, or reminder.
- summary should describe interaction type such as Meeting, Call, Follow-up, Visit.

Example:

Input:
Met Dr. Sharma yesterday at Apollo Hospital.
Discussed diabetes medicine Glycomet.
Doctor requested a follow-up call next week.

Output:
{{
    "doctor_name": "Dr. Sharma",
    "hospital": "Apollo Hospital",
    "discussion": "Discussed diabetes medicine.",
    "medicines": "Glycomet",
    "follow_up": "Next week",
    "summary": "Meeting"
}}

User Input:
{user_input}
"""

    response = llm.invoke(
        [HumanMessage(content=prompt)]
    )

    # Extract text from Gemini response
    if isinstance(response.content, list):
        text = ""

        for item in response.content:
            if isinstance(item, dict) and item.get("type") == "text":
                text += item.get("text", "")
            elif hasattr(item, "text"):
                text += item.text
    else:
        text = response.content

    # Clean response
    text = text.strip()

    # Remove markdown JSON formatting
    if text.startswith("```json"):
        text = text.replace("```json", "").replace("```", "").strip()

    elif text.startswith("```"):
        text = text.replace("```", "").strip()

    try:
        return json.loads(text)

    except json.JSONDecodeError:
        return {
            "doctor_name": "",
            "hospital": "",
            "discussion": text,
            "medicines": "",
            "follow_up": "",
            "summary": ""
        }