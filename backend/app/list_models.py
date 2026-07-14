import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

api_key = os.getenv("GOOGLE_API_KEY")
print("API Key starts with:", api_key[:5] + "...")

genai.configure(api_key=api_key)

try:
    models = genai.list_models()
    for model in models:
        print(model.name)
except Exception as e:
    print("ERROR:", e)