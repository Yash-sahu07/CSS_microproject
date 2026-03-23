from flask import Flask
from flask_cors import CORS
from routes.projects import project_routes
from routes.prompts import prompt_routes
from routes.auth import auth_routes

app = Flask(__name__)
CORS(app)

app.register_blueprint(project_routes, url_prefix="/api/projects")
app.register_blueprint(prompt_routes, url_prefix="/api/prompts")
app.register_blueprint(auth_routes, url_prefix="/api/auth")

if __name__ == "__main__":
    app.run(debug=True)