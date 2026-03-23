from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")
if not MONGO_URI:
    raise RuntimeError("MONGO_URI is not set in environment. Please add it to .env")

client = MongoClient(MONGO_URI)
try:
    # verify that MongoDB is reachable
    client.admin.command('ping')
except Exception as e:
    raise RuntimeError(f"Unable to connect to MongoDB: {e}")

db = client["devconnect"]