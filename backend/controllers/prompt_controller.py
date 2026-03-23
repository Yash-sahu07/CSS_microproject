from flask import jsonify
from services.prompt_service import upvote_prompt

def upvote_prompt_controller(prompt_id):

    result = upvote_prompt(prompt_id)

    if result:
        return jsonify({"message": "Prompt upvoted"})
    
    return jsonify({"message": "Prompt not found"}), 404