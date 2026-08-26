# 🌾 AgriHub — Unified Kisan Agricultural Intelligence Platform

AgriHub is a full-stack, AI-powered agricultural intelligence portal designed to help Indian farmers maximize crop yields, detect plant diseases, calculate optimal fertilizer dosages, plan crop rotations, and manage farm finances.

---

## 🏗️ Architecture Overview

AgriHub is composed of three interconnected tiers:

1. **Frontend (`client/`)**: Modern, responsive React 19 + Vite single-page application styled with Tailwind CSS, Lucide icons, and real-time telemetry.
2. **Backend API (`server/`)**: Modular Node.js / Express 5 API server providing weather geocoding with fuzzy spell correction, ICAR crop calendars, rotation engines, and automated local ML fallbacks.
3. **ML Microservice (`ml_service/`)**: Python Flask microservice (port 5001) running Scikit-Learn models trained on multi-parameter agricultural datasets (NPK, pH, temperature, humidity, rainfall). Also includes a standalone Streamlit Plant Disease detector.

---

## 🚀 Quick Start (Local Development)

### 1. Prerequisites
- **Node.js**: v18.0 or higher
- **Python**: v3.9 or higher with `pip`

### 2. Install Dependencies
```bash
# Install root, client, and server dependencies
npm run install:all

# Install Python ML dependencies
python -m pip install -r ml_service/requirements.txt
```

### 3. Configure Environment Variables
Copy the example environment files:
```bash
# Server environment
cp server/.env.example server/.env

# Client environment (optional for local dev)
cp client/.env.example client/.env
```

### 4. Start All Services Concurrently
```bash
npm run dev
# OR on Windows:
start_all.bat
```

Services will start at:
- **Frontend**: `http://localhost:5173`
- **Node API Server**: `http://localhost:5000`
- **Python ML Microservice**: `http://127.0.0.1:5001`

---

## 🌐 Production Deployment Guide

### Option A: Static Frontend + Separate Backend (Recommended)

#### 1. Deploy Frontend (Vercel / Netlify / Cloudflare Pages)
- **Root Directory**: `client`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variable**:
  - `VITE_API_URL`: URL of your deployed backend server (e.g. `https://agrihub-api.onrender.com`)

#### 2. Deploy Backend (Render / Railway / Fly.io / Heroku)
- **Root Directory**: `server`
- **Build Command**: `npm install`
- **Start Command**: `node server.js`
- **Environment Variables**:
  - `PORT`: `5000` (or assigned by platform)
  - `FLASK_URL`: URL of your deployed Python ML service (or leave unset to use high-accuracy built-in Node.js ML engine)
  - `OPENWEATHER_API_KEY`: Your OpenWeatherMap API key (optional for live weather)

#### 3. Deploy Python ML Microservice (Render / Railway)
- **Root Directory**: `ml_service`
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `python app.py`

---

## 📦 Key Modules

- 🍀 **Plant Disease Diagnosis**: Visual symptoms analysis, confidence ratings, and ICAR remedies.
- 🌾 **Crop Recommendation**: Multi-factor NPK, pH, climate, and rainfall ML predictor.
- 🧪 **Fertilizer Recommendation**: Precise NPK deficit calculations for 7 fertilizer classes.
- 💰 **Yield & Revenue Calculator**: Projected harvest income by crop, state, season, and acreage.
- ⛅ **Weather & Spray Forecast**: Fuzzy-matched city weather with agricultural spray advisories.
- 🚜 **Land Preparation Guide**: Soil-specific tillage, leveling, and organic amendment protocols.
- 🔄 **Crop Rotation Engine**: Multi-phase crop rotation plans preventing soil fatigue.
- 🗓️ **Crop Calendar**: Regional planting and harvesting timetables.
- 📒 **Farm Khata**: Farm financial ledger with cash-flow analytics.
- 🏛️ **Govt Schemes**: Directory of Central and State agricultural subsidies.
- 📍 **My Plots**: Farm parcel tracker with real-time health scores.
