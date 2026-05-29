from flask import Blueprint, request, jsonify
import cv2
import numpy as np
import base64
from detection.pose_detector import PoseDetector

detection_bp = Blueprint('detection', __name__)
detector = PoseDetector()

@detection_bp.route('/process-frame', methods=['POST'])
def process_frame():
    data = request.get_json()
    frame_data = data.get('frame')
    exercise_type = data.get('exercise', 'bicep_curl')
    
    if not frame_data:
        return jsonify({"error": "No frame provided"}), 400
    
    # Decode base64 frame
    try:
        encoded_data = frame_data.split(',')[1]
        nparr = np.frombuffer(base64.b64decode(encoded_data), np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        if img is None:
            return jsonify({"error": "Failed to decode image"}), 400

        # Process frame
        img = detector.find_pose(img)
        landmarks = detector.get_landmarks()
        count, stage, accuracy = detector.track_exercise(landmarks, exercise_type)
        
        # Optionally encode processed image back to base64
        _, buffer = cv2.imencode('.jpg', img)
        processed_frame = base64.b64encode(buffer).decode('utf-8')
        
        return jsonify({
            "count": count,
            "stage": stage,
            "accuracy": accuracy,
            "processed_frame": f"data:image/jpeg;base64,{processed_frame}"
        }), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@detection_bp.route('/reset-counter', methods=['POST'])
def reset_counter():
    detector.counter = 0
    detector.stage = None
    return jsonify({"message": "Counter reset successfully"}), 200
