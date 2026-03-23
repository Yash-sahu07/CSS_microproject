from flask import Blueprint, request, jsonify
from config.db import db
from flask_bcrypt import Bcrypt
from utils.auth_utils import generate_token
from utils.auth_middleware import token_required
from bson import ObjectId
from bson import ObjectId

auth_routes = Blueprint("auth", __name__)
bcrypt = Bcrypt()

# SIGNUP
@auth_routes.route("/signup", methods=["POST"])
def signup():

    data = request.json

    username = data["username"]
    email = data["email"]
    password = data["password"]

    existing = db.users.find_one({"email": email})

    if existing:
        return jsonify({"message": "User already exists"}), 400

    hashed = bcrypt.generate_password_hash(password).decode("utf-8")

    user = {
        "username": username,
        "email": email,
        "password": hashed,
        "saved_prompts": []
    }

    result = db.users.insert_one(user)

    token = generate_token(str(result.inserted_id))

    return jsonify({
        "message": "User created",
        "token": token
    })


# LOGIN
@auth_routes.route("/login", methods=["POST"])
def login():

    data = request.json

    email = data["email"]
    password = data["password"]

    user = db.users.find_one({"email": email})

    if not user:
        return jsonify({"message": "Invalid credentials"}), 401

    if not bcrypt.check_password_hash(user["password"], password):
        return jsonify({"message": "Invalid credentials"}), 401

    token = generate_token(str(user["_id"]))

    return jsonify({
        "message": "Login successful",
        "token": token
    })


@auth_routes.route("/me", methods=["GET"])
@token_required
def get_current_user():
    user_id = request.user_id
    user = db.users.find_one({"_id": ObjectId(user_id)}, {"password": 0})

    if not user:
        return jsonify({"message": "User not found"}), 404

    user["id"] = str(user["_id"])
    user["_id"] = str(user["_id"])

    return jsonify(user)