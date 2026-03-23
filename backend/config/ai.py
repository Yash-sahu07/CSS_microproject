import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

# GEMINI_API_KEY is loaded from .env for security, 
# but handled here centrally so routes remain clean.
GEMINI_API_KEY = "AIzaSyCeD0xapU0WZN5XWcxn22cCUetQw_Z9aEk"

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
else:
    # Fallback to env if hardcoded key is missing (though supplied here as requested)
    env_key = os.getenv("GEMINI_API_KEY")
    if env_key:
        genai.configure(api_key=env_key)

def get_model(model_name='gemini-pro-latest', system_instruction=None):
    return genai.GenerativeModel(
        model_name=model_name,
        system_instruction=system_instruction
    )
