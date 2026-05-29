# GYM AI - Futuristic Fitness Analytics Platform

GYM AI is a modern, AI-powered fitness application that uses real-time pose detection to track your workouts, count reps, and analyze your posture. Built with a sleek futuristic dark UI, it provides athletes with precision metrics and interactive feedback.

## 🚀 Features

- **AI Pose Detection:** Real-time analysis for Bicep Curls, Squats, and Pushups using MediaPipe.
- **Rep Counter:** Automated counting with stage detection (up/down).
- **Posture Correction:** Live feedback to improve form and prevent injuries.
- **SaaS Dashboard:** Comprehensive analytics with Recharts.
- **Futuristic UI:** Dark mode with Glassmorphism and Neon accents.
- **Secure Auth:** JWT-based authentication system.

## 🛠️ Tech Stack

### Frontend
- **React.js + Vite**
- **Tailwind CSS** (Styling)
- **Framer Motion** (Animations)
- **Recharts** (Data Visualization)
- **Lucide React** (Icons)
- **Axios** (API Requests)

### Backend
- **Flask** (Python)
- **OpenCV & MediaPipe** (Computer Vision)
- **SQLAlchemy** (Database ORM)
- **SQLite** (Default Database)
- **PyJWT** (Authentication)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16+)
- Python (v3.8+)

### Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file:
   ```bash
   cp .env.example .env
   ```
5. Start the server:
   ```bash
   python app.py
   ```

### Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🧪 API Documentation

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | Register a new user |
| `/api/auth/login` | POST | Login and receive JWT |
| `/api/detection/process-frame` | POST | Analyze webcam frame |
| `/api/detection/reset-counter` | POST | Reset the AI rep counter |
| `/health` | GET | Backend health check |

## 📐 Project Structure

```
.
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI
│   │   ├── pages/          # Main Views
│   │   └── assets/         # Styles/Images
├── server/                 # Flask Backend
│   ├── detection/          # AI Logic
│   ├── routes/             # API Endpoints
│   ├── models/             # Database Models
│   └── database/           # DB Config
└── README.md
```

## 🔮 Future Roadmap
- [ ] Integration with Wearable devices (Apple Watch, Fitbit).
- [ ] Personalized AI Workout plans.
- [ ] Social features for competing with friends.
- [ ] Multi-angle camera support.

## 📄 License
MIT License.
