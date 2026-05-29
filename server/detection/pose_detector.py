import cv2
import mediapipe as mp
import numpy as np

class PoseDetector:
    def __init__(self):
        self.mp_pose = mp.solutions.pose
        self.pose = self.mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5)
        self.mp_draw = mp.solutions.drawing_utils
        
        # Rep counting state
        self.counter = 0
        self.stage = None # 'up' or 'down'
        
    def calculate_angle(self, a, b, c):
        a = np.array(a) # First
        b = np.array(b) # Mid
        c = np.array(c) # End
        
        radians = np.arctan2(c[1]-b[1], c[0]-b[0]) - np.arctan2(a[1]-b[1], a[0]-b[0])
        angle = np.abs(radians*180.0/np.pi)
        
        if angle > 180.0:
            angle = 360-angle
            
        return angle

    def find_pose(self, img, draw=True):
        img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        self.results = self.pose.process(img_rgb)
        if self.results.pose_landmarks:
            if draw:
                self.mp_draw.draw_landmarks(img, self.results.pose_landmarks, self.mp_pose.POSE_CONNECTIONS)
        return img

    def get_landmarks(self):
        landmarks = []
        if self.results.pose_landmarks:
            for id, lm in enumerate(self.results.pose_landmarks.landmark):
                landmarks.append([lm.x, lm.y, lm.z, lm.visibility])
        return landmarks

    def track_exercise(self, landmarks, exercise_type):
        if not landmarks:
            return self.counter, self.stage, 0
        
        feedback = ""
        accuracy = 100
        
        if exercise_type == 'bicep_curl':
            # Right arm landmarks
            shoulder = [landmarks[self.mp_pose.PoseLandmark.LEFT_SHOULDER.value][0], landmarks[self.mp_pose.PoseLandmark.LEFT_SHOULDER.value][1]]
            elbow = [landmarks[self.mp_pose.PoseLandmark.LEFT_ELBOW.value][0], landmarks[self.mp_pose.PoseLandmark.LEFT_ELBOW.value][1]]
            wrist = [landmarks[self.mp_pose.PoseLandmark.LEFT_WRIST.value][0], landmarks[self.mp_pose.PoseLandmark.LEFT_WRIST.value][1]]
            
            angle = self.calculate_angle(shoulder, elbow, wrist)
            
            # Curl counter logic
            if angle > 160:
                self.stage = "down"
            if angle < 30 and self.stage == 'down':
                self.stage = "up"
                self.counter += 1
            
        elif exercise_type == 'squat':
            hip = [landmarks[self.mp_pose.PoseLandmark.LEFT_HIP.value][0], landmarks[self.mp_pose.PoseLandmark.LEFT_HIP.value][1]]
            knee = [landmarks[self.mp_pose.PoseLandmark.LEFT_KNEE.value][0], landmarks[self.mp_pose.PoseLandmark.LEFT_KNEE.value][1]]
            ankle = [landmarks[self.mp_pose.PoseLandmark.LEFT_ANKLE.value][0], landmarks[self.mp_pose.PoseLandmark.LEFT_ANKLE.value][1]]
            
            angle = self.calculate_angle(hip, knee, ankle)
            
            if angle > 160:
                self.stage = "up"
            if angle < 90 and self.stage == 'up':
                self.stage = "down"
                self.counter += 1
                
        elif exercise_type == 'push_up':
            shoulder = [landmarks[self.mp_pose.PoseLandmark.LEFT_SHOULDER.value][0], landmarks[self.mp_pose.PoseLandmark.LEFT_SHOULDER.value][1]]
            elbow = [landmarks[self.mp_pose.PoseLandmark.LEFT_ELBOW.value][0], landmarks[self.mp_pose.PoseLandmark.LEFT_ELBOW.value][1]]
            wrist = [landmarks[self.mp_pose.PoseLandmark.LEFT_WRIST.value][0], landmarks[self.mp_pose.PoseLandmark.LEFT_WRIST.value][1]]
            
            angle = self.calculate_angle(shoulder, elbow, wrist)
            
            if angle > 160:
                self.stage = "up"
            if angle < 70 and self.stage == 'up':
                self.stage = "down"
                self.counter += 1

        return self.counter, self.stage, accuracy
