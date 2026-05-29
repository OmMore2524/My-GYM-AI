from database.db_config import db
from datetime import datetime
import jwt
import os

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Fitness Profile
    bmi = db.Column(db.Float, nullable=True)
    weight = db.Column(db.Float, nullable=True)
    height = db.Column(db.Float, nullable=True)
    goal = db.Column(db.String(200), nullable=True)
    
    workouts = db.relationship('Workout', backref='user', lazy=True)

    def generate_auth_token(self):
        return jwt.encode(
            {'user_id': self.id, 'exp': datetime.utcnow().timestamp() + 86400},
            os.environ.get('SECRET_KEY', 'default_secret_key'),
            algorithm='HS256'
        )

class Workout(db.Model):
    __tablename__ = 'workouts'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    exercise_name = db.Column(db.String(100), nullable=False)
    reps = db.Column(db.Integer, default=0)
    accuracy = db.Column(db.Float, default=0.0)
    calories_burned = db.Column(db.Float, default=0.0)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
