from config.db import db
from bson import ObjectId

def upvote_prompt(prompt_id):

    result = db.prompts.update_one(
        {"_id": ObjectId(prompt_id)},
        {"$inc": {"upvotes": 1}}
    )

    return result.modified_count