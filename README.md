#  CityAssist — Citizen UX (Frontend)

### Hackathon Project | Smart City Management System

CityAssist is a **Progressive Web App (PWA)** that empowers citizens with real-time urban insights — including **air-quality alerts, route recommendations, outage tracking, and smart issue reporting** — built with **React + FastAPI**.

---

## Tech Stack

| Layer | Technology |
|--------|-------------|
| Frontend Framework | React (Vite/CRA) |
| Styling | CSS3 (Custom + Gradients) |
| State Handling | React Hooks |
| Icons | Font Awesome |
| Backend Integration | REST APIs (FastAPI) |
| Packaging | PWA (Service Worker + Manifest) |

---

## 📱 Key Features

### 1 Onboarding
- Create a quick profile (name, age, medical conditions, commute).
- Grant consent for receiving notifications.
- Data stored locally using `localStorage`.

### 2 Personalized Alerts
- Fetches real-time air-quality alerts from Python FastAPI backend.
- Displays alert message + severity + model metadata.

### 3 Route Recommender
- Suggests alternate commute routes based on time of day and city.
- Uses backend ML logic for route prediction.

### 4 Outage Predictor
- Predicts utility outage restoration ETA.
- Inputs: `area`, `weather`, `load`.

### 5 Report an Issue
- Upload a photo (pothole, garbage, water leak, etc.).
- Returns mock ML classification with label and confidence score.

### 6 Notifications Center
- Displays local and real-time alerts (read/unread toggle).
- Responsive card layout.

### 7 Local Services Directory
- Nearby hospitals, pharmacies, and community centers.
- Click-to-call 📞 and “Get Directions” 📍 buttons.

### 8 PWA & Offline Support
- Installable web app with service worker.
- Works offline and supports caching of key pages.

---

##  Screenshots

| Onboarding | Alerts | Routes | Outage |
|-------------|---------|--------|--------|
| ![Onboarding](public/screenshots/onboarding.png) | ![Alerts](public/screenshots/alerts.png) | ![Routes](public/screenshots/routes.png) | ![Outage](public/screenshots/outage.png) |

| Report Issue | Notifications | Services |
|---------------|----------------|-----------|
| ![Report](public/screenshots/report.png) | ![Notifications](public/screenshots/notifications.png) | ![Services](public/screenshots/services.png) |

---

##  Setup Instructions

###  1. Clone the repository
```bash
git clone https://github.com/YourUsername/cityassist-frontend.git
cd cityassist-frontend
