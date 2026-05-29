from flask import Flask, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
from database.db_config import db, init_db
from routes.auth_routes import auth_bp
from routes.detection_routes import detection_bp

load_dotenv()

app = Flask(__name__)
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'default_secret_key')
CORS(app)

# Initialize Database
init_db(app)

# Register Blueprints
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(detection_bp, url_prefix='/api/detection')

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "message": "AI Gym Backend is running"}), 200

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    app.run(debug=True, host='0.0.0.0', port=port)
