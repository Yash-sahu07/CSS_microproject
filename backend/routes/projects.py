from flask import Blueprint, request, jsonify
from config.db import db
from utils.auth_middleware import token_required
from bson import ObjectId

project_routes = Blueprint("projects", __name__)

@project_routes.route("/", methods=["GET"], strict_slashes=False)
def get_projects():
    projects = list(db.projects.find())
    for p in projects:
        p["id"] = str(p["_id"])
        p["_id"] = str(p["_id"])
    return jsonify(projects)


@project_routes.route("/<project_id>", methods=["GET"])
def get_project(project_id):
    if not ObjectId.is_valid(project_id):
        return jsonify({"message": "Invalid project ID"}), 400
        
    project = db.projects.find_one({"_id": ObjectId(project_id)})
    if not project:
        return jsonify({"message": "Project not found"}), 404

    project["id"] = str(project["_id"])
    del project["_id"]
    return jsonify(project)


@project_routes.route("/<project_id>", methods=["PUT"])
def update_project(project_id):
    if not ObjectId.is_valid(project_id):
        return jsonify({"message": "Invalid project ID"}), 400
        
    data = request.json
    update = {}

    if "name" in data:
        update["name"] = data["name"]
    if "description" in data:
        update["description"] = data["description"]
    if "tech_stack" in data:
        update["tech_stack"] = data["tech_stack"]
    if "github_url" in data:
        update["github_url"] = data["github_url"]

    if not update:
        return jsonify({"message": "Nothing to update"}), 400

    result = db.projects.update_one({"_id": ObjectId(project_id)}, {"$set": update})
    if result.matched_count == 0:
        return jsonify({"message": "Project not found"}), 404

    return jsonify({"message": "Project updated"})


@project_routes.route("/<project_id>", methods=["DELETE"])
@token_required
def delete_project(project_id):
    if not ObjectId.is_valid(project_id):
        return jsonify({"message": "Invalid project ID"}), 400
        
    project = db.projects.find_one({"_id": ObjectId(project_id)})
    if not project:
        return jsonify({"message": "Project not found"}), 404
        
    if project.get("created_by") != request.user_id:
        return jsonify({"message": "Unauthorized"}), 403

    result = db.projects.delete_one({"_id": ObjectId(project_id)})
    return jsonify({"message": "Project deleted"})


@project_routes.route("/", methods=["POST"], strict_slashes=False)
@token_required
def create_project():
    data = request.json

    project = {
        "name": data.get("name", data.get("title", "")),
        "description": data.get("description", ""),
        "tech_stack": data.get("tech_stack", []),
        "github_url": data.get("github_url", ""),
        "created_by": request.user_id,
        "contributors": [],
        "discussion": []
    }

    db.projects.insert_one(project)

    return jsonify({"message": "Project created"})


@project_routes.route("/join/<project_id>", methods=["POST"])
@token_required
def join_project(project_id):
    if not ObjectId.is_valid(project_id):
        return jsonify({"message": "Invalid project ID"}), 400

    user_id = request.user_id

    db.projects.update_one(
        {"_id": ObjectId(project_id)},
        {"$addToSet": {"contributors": user_id}}
    )

    return jsonify({"message": "Joined project"})

@project_routes.route("/discussion/<project_id>", methods=["POST"])
@token_required
def add_discussion(project_id):
    if not ObjectId.is_valid(project_id):
        return jsonify({"message": "Invalid project ID"}), 400

    data = request.json
    user_id = request.user_id

    message = {
        "user_id": user_id,
        "message": data["message"]
    }

    db.projects.update_one(
        {"_id": ObjectId(project_id)},
        {"$push": {"discussion": message}}
    )

    return jsonify({"message": "Message added"})