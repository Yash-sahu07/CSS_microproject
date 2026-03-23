from flask import Blueprint, request, jsonify
from config.db import db
from utils.auth_middleware import token_required
from utils.auth_utils import SECRET
from bson import ObjectId
import jwt
import os
from config.ai import get_model

prompt_routes = Blueprint("prompts", __name__)

def get_current_user_id():
    """Helper to get user_id from token without requiring it (for optional auth routes)"""
    auth_header = request.headers.get("Authorization", "")
    if auth_header.startswith("Bearer "):
        try:
            token = auth_header[7:]
            payload = jwt.decode(token, SECRET, algorithms=["HS256"])
            return payload.get("user_id")
        except (jwt.ExpiredSignatureError, jwt.InvalidTokenError, Exception):
            return None
    return None



# GET ALL PROMPTS
@prompt_routes.route("/", methods=["GET"], strict_slashes=False)
def get_prompts():

    prompts = list(db.prompts.find())
    
    # Check if user is authenticated to mark saved prompts
    user_id = get_current_user_id()
    
    # Get user's saved prompts if authenticated
    saved_prompt_ids = []
    if user_id:
        user = db.users.find_one({"_id": ObjectId(user_id)})
        if user:
            saved_prompt_ids = user.get("saved_prompts", [])

    for prompt in prompts:
        prompt["id"] = str(prompt["_id"])
        del prompt["_id"]
        if "prompt_text" in prompt and "content" not in prompt:
            prompt["content"] = prompt["prompt_text"]
        # Mark if saved by current user
        if user_id and prompt["id"] in saved_prompt_ids:
            prompt["is_saved"] = True

    return jsonify(prompts)


@prompt_routes.route("/<prompt_id>", methods=["GET"])
def get_prompt(prompt_id):
    if not ObjectId.is_valid(prompt_id):
        return jsonify({"message": "Invalid prompt ID"}), 400
        
    prompt = db.prompts.find_one({"_id": ObjectId(prompt_id)})
    if not prompt:
        return jsonify({"message": "Prompt not found"}), 404

    # Check if user is authenticated to mark saved prompt
    user_id = get_current_user_id()

    prompt["id"] = str(prompt["_id"])
    del prompt["_id"]
    if "prompt_text" in prompt and "content" not in prompt:
        prompt["content"] = prompt["prompt_text"]
    
    # Mark if saved by current user
    if user_id:
        user = db.users.find_one({"_id": ObjectId(user_id)})
        if user:
            saved_prompt_ids = user.get("saved_prompts", [])
            if prompt["id"] in saved_prompt_ids:
                prompt["is_saved"] = True

    return jsonify(prompt)


@prompt_routes.route("/<prompt_id>", methods=["PUT"])
def update_prompt(prompt_id):
    if not ObjectId.is_valid(prompt_id):
        return jsonify({"message": "Invalid prompt ID"}), 400
        
    data = request.json
    update_data = {}

    if "title" in data:
        update_data["title"] = data["title"]
    if "content" in data:
        update_data["content"] = data["content"]
    if "category" in data:
        update_data["category"] = data["category"]

    if not update_data:
        return jsonify({"message": "Nothing to update"}), 400

    result = db.prompts.update_one({"_id": ObjectId(prompt_id)}, {"$set": update_data})
    if result.matched_count == 0:
        return jsonify({"message": "Prompt not found"}), 404

    return jsonify({"message": "Prompt updated"})


@prompt_routes.route("/<prompt_id>", methods=["DELETE"])
@token_required
def delete_prompt(prompt_id):
    if not ObjectId.is_valid(prompt_id):
        return jsonify({"message": "Invalid prompt ID"}), 400
        
    prompt = db.prompts.find_one({"_id": ObjectId(prompt_id)})
    if not prompt:
        return jsonify({"message": "Prompt not found"}), 404
        
    if prompt.get("created_by") != request.user_id:
        return jsonify({"message": "Unauthorized"}), 403

    result = db.prompts.delete_one({"_id": ObjectId(prompt_id)})
    return jsonify({"message": "Prompt deleted"})


# CREATE PROMPT
@prompt_routes.route("/", methods=["POST"], strict_slashes=False)
@token_required
def create_prompt():

    data = request.json

    prompt = {
        "title": data.get("title", ""),
        "content": data.get("content", data.get("prompt_text", "")),
        "category": data.get("category", "General"),
        "created_by": request.user_id,
        "upvotes": 0,
        "liked_by": [],
        "comments": []
    }

    result = db.prompts.insert_one(prompt)

    return jsonify({
        "message": "Prompt added",
        "prompt_id": str(result.inserted_id)
    })


# UPVOTE PROMPT
@prompt_routes.route("/upvote/<prompt_id>", methods=["PUT"])
@token_required
def upvote_prompt(prompt_id):
    if not ObjectId.is_valid(prompt_id):
        return jsonify({"message": "Invalid prompt ID"}), 400

    result = db.prompts.update_one(
        {"_id": ObjectId(prompt_id)},
        {"$inc": {"upvotes": 1}}
    )
    
    if result.matched_count == 0:
        return jsonify({"message": "Prompt not found"}), 404

    return jsonify({"message": "Prompt upvoted"})


# LIKE/UNLIKE PROMPT
@prompt_routes.route("/like/<prompt_id>", methods=["POST"])
@token_required
def like_prompt(prompt_id):
    if not ObjectId.is_valid(prompt_id):
        return jsonify({"message": "Invalid prompt ID"}), 400
        
    user_id = request.user_id
    
    prompt = db.prompts.find_one({"_id": ObjectId(prompt_id)})
    if not prompt:
        return jsonify({"message": "Prompt not found"}), 404
    
    liked_by = prompt.get("liked_by", [])
    
    if user_id in liked_by:
        # Unlike
        db.prompts.update_one(
            {"_id": ObjectId(prompt_id)},
            {"$pull": {"liked_by": user_id}}
        )
        message = "Prompt unliked"
    else:
        # Like
        db.prompts.update_one(
            {"_id": ObjectId(prompt_id)},
            {"$addToSet": {"liked_by": user_id}}
        )
        message = "Prompt liked"
    
    # Get updated prompt to return like count
    updated_prompt = db.prompts.find_one({"_id": ObjectId(prompt_id)})
    like_count = len(updated_prompt.get("liked_by", []))
    
    return jsonify({
        "message": message,
        "like_count": like_count,
        "is_liked": user_id in updated_prompt.get("liked_by", [])
    })


# SAVE PROMPT
@prompt_routes.route("/save/<prompt_id>", methods=["POST"])
@token_required
def save_prompt(prompt_id):
    if not ObjectId.is_valid(prompt_id):
        return jsonify({"message": "Invalid prompt ID"}), 400

    user_id = request.user_id

    db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$addToSet": {"saved_prompts": prompt_id}}
    )

    return jsonify({"message": "Prompt saved"})


# UNSAVE PROMPT
@prompt_routes.route("/unsave/<prompt_id>", methods=["POST"])
@token_required
def unsave_prompt(prompt_id):
    if not ObjectId.is_valid(prompt_id):
        return jsonify({"message": "Invalid prompt ID"}), 400

    user_id = request.user_id

    db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$pull": {"saved_prompts": prompt_id}}
    )

    return jsonify({"message": "Prompt unsaved"})


# SEARCH PROMPTS
@prompt_routes.route("/search", methods=["GET"])
def search_prompts():

    query = request.args.get("q", "")

    prompts = list(
        db.prompts.find(
            {"title": {"$regex": query, "$options": "i"}}
        )
    )

    user_id = get_current_user_id()
    saved_prompt_ids = []
    if user_id:
        user = db.users.find_one({"_id": ObjectId(user_id)})
        if user:
            saved_prompt_ids = user.get("saved_prompts", [])

    for prompt in prompts:
        prompt["id"] = str(prompt["_id"])
        del prompt["_id"]
        if "prompt_text" in prompt and "content" not in prompt:
            prompt["content"] = prompt["prompt_text"]
        
        if user_id and prompt["id"] in saved_prompt_ids:
            prompt["is_saved"] = True

    return jsonify(prompts)


# GET LIKED PROMPTS
@prompt_routes.route("/liked", methods=["GET"])
@token_required
def get_liked_prompts():
    user_id = request.user_id
    
    prompts = list(db.prompts.find({"liked_by": user_id}))

    # mark saved state for liked prompts too
    user = db.users.find_one({"_id": ObjectId(user_id)})
    saved_prompt_ids = user.get("saved_prompts", []) if user else []
    
    for prompt in prompts:
        prompt["id"] = str(prompt["_id"])
        del prompt["_id"]
        prompt["is_liked"] = True
        if prompt["id"] in saved_prompt_ids:
            prompt["is_saved"] = True
        if "prompt_text" in prompt and "content" not in prompt:
            prompt["content"] = prompt["prompt_text"]
    
    return jsonify(prompts)


# GET SAVED PROMPTS
@prompt_routes.route("/saved", methods=["GET"])
@token_required
def get_saved_prompts():
    user_id = request.user_id
    
    user = db.users.find_one({"_id": ObjectId(user_id)})
    if not user:
        return jsonify({"message": "User not found"}), 404
    
    saved_prompt_ids = user.get("saved_prompts", [])
    prompts = []
    
    for prompt_id in saved_prompt_ids:
        prompt = db.prompts.find_one({"_id": ObjectId(prompt_id)})
        if prompt:
            prompt["id"] = str(prompt["_id"])
            del prompt["_id"]
            prompt["is_saved"] = True
            if "prompt_text" in prompt and "content" not in prompt:
                prompt["content"] = prompt["prompt_text"]
            prompts.append(prompt)
    
    return jsonify(prompts)


@prompt_routes.route("/trending", methods=["GET"])
def trending_prompts():
    prompts = list(
        db.prompts.find().sort("upvotes", -1).limit(10)
    )

    user_id = get_current_user_id()
    saved_prompt_ids = []
    if user_id:
        user = db.users.find_one({"_id": ObjectId(user_id)})
        if user:
            saved_prompt_ids = user.get("saved_prompts", [])

    for prompt in prompts:
        prompt["id"] = str(prompt["_id"])
        del prompt["_id"]
        if "prompt_text" in prompt and "content" not in prompt:
            prompt["content"] = prompt["prompt_text"]
        
        if user_id and prompt["id"] in saved_prompt_ids:
            prompt["is_saved"] = True

    return jsonify(prompts)


@prompt_routes.route("/comment/<prompt_id>", methods=["POST"])
@token_required
def comment_prompt(prompt_id):
    if not ObjectId.is_valid(prompt_id):
        return jsonify({"message": "Invalid prompt ID"}), 400

    prompt = db.prompts.find_one({"_id": ObjectId(prompt_id)})
    if not prompt:
        return jsonify({"message": "Prompt not found"}), 404

    data = request.json
    user_id = request.user_id

    comment = {
        "user_id": user_id,
        "text": data["text"]
    }

    db.prompts.update_one(
        {"_id": ObjectId(prompt_id)},
        {"$push": {"comments": comment}}
    )

    return jsonify({"message": "Comment added"})


# IMPROVISE PROMPT
@prompt_routes.route("/improvise/<prompt_id>", methods=["POST"])
@token_required
def improvise_prompt(prompt_id):
    if not ObjectId.is_valid(prompt_id):
        return jsonify({"message": "Invalid prompt ID"}), 400
        
    data = request.json
    feature_description = data.get("feature_description", "")
    chat_history = data.get("chat_history", [])  # Support for chat history
    
    if not feature_description and not chat_history:
        return jsonify({"message": "Feature description or chat history is required"}), 400
    
    prompt = db.prompts.find_one({"_id": ObjectId(prompt_id)})
    if not prompt:
        return jsonify({"message": "Prompt not found"}), 404
    
    original_content = prompt.get("content", prompt.get("prompt_text", ""))
    
    try:
        system_prompt = (
            "You are an expert prompt engineer and AI assistant. Your goal is to deeply "
            "improve and refine prompts to make them highly effective, structured, and detailed.\n"
            "DO NOT just repeat the original prompt. Instead, enhance it by adding:\n"
            "- A clear persona or role\n"
            "- Step-by-step instructions or clear objectives\n"
            "- Necessary constraints, tone, and formatting rules (e.g., markdown, tables)\n"
            "- Edge cases and detailed context\n"
            "If this is a continuation of a chat, refine the previously generated prompt based on new instructions.\n\n"
            f"Original prompt reference to improve:\n{original_content}"
        )

        # Use the centralized model helper
        model = get_model(system_instruction=system_prompt)
        
        # Convert chat_history to Gemini format
        formatted_history = []
        for msg in chat_history:
            role = "user" if msg["role"] == "user" else "model"
            formatted_history.append({"role": role, "parts": [msg["content"]]})
        
        # Create chat session with history
        chat = model.start_chat(history=formatted_history)
        
        current_query = feature_description
        if not current_query and chat_history:
            # If no feature_description, assume we are processing the last user message in history
            user_messages = [m for m in chat_history if m["role"] == "user"]
            if user_messages:
                current_query = user_messages[-1]["content"]

        if not current_query:
            return jsonify({"message": "No query found to process"}), 400

        # Send the current request
        response = chat.send_message(current_query)
        generated_prompt = response.text.strip()
        
        return jsonify({
            "original_prompt": original_content,
            "feature_description": feature_description,
            "generated_prompt": generated_prompt,
            "engine": "gemini"
        })
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"message": f"Gemini AI generation failed: {str(e)}"}), 500