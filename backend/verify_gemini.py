import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

# Using the key from config/ai.py to verify
API_KEY = "AIzaSyCeD0xapU0WZN5XWcxn22cCUetQw_Z9aEk"
genai.configure(api_key=API_KEY)

print("Listing supported models for the provided API key:")
try:
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"- {m.name}")
except Exception as e:
    print(f"Error listing models: {e}")
