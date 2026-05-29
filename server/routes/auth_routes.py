from flask import Blueprint, request, jsonify
from database.db_config import db
from models.user import User
import hashlib

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    if not data or not data.get('username') or not data.get('password') or not data.get('email'):
        return jsonify({"message": "Missing required fields"}), 400
    
    if User.query.filter_by(username=data['username']).first():
        return jsonify({"message": "Username already exists"}), 400

    hashed_password = hashlib.sha256(data['password'].encode()).hexdigest()
    new_user = User(
        username=data['username'],
        email=data['email'],
        password_hash=hashed_password
    )
    
    db.session.add(new_user)
    db.session.commit()
    
    return jsonify({"message": "User created successfully"}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(username=data.get('username')).first()
    
    if user and user.password_hash == hashlib.sha256(data.get('password').encode()).hexdigest():
        token = user.generate_auth_token()
        return jsonify({
            "token": token,
            "user": {"id": user.id, "username": user.username, "email": user.email}
        }), 200
        
    return jsonify({"message": "Invalid credentials"}), 401
