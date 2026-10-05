# 🌾 AgriHub — Unified Kisan Agricultural Intelligence Platform

AgriHub is a full-stack, AI-powered agricultural intelligence portal designed to help Indian farmers maximize crop yields, detect plant diseases, calculate optimal fertilizer dosages, plan crop rotations, inspect hyper-local weather via Google Maps, and manage farm finances in multiple Indian languages (**English**, **বাংলা**, **हिंदी**).

---

## 🌟 Key Features & Modules

- 🗺️ **Google Maps Agro-Station Navigator**: 
  - Real-time interactive Google Map with Vector & Satellite Hybrid views via `@vis.gl/react-google-maps`.
  - Google Place Autocomplete (New Places API & AutocompleteService fallback) with instant search for Indian districts, villages, and mandis.
  - Interactive map click: pinpoint any exact field or farm parcel to get immediate localized weather and agro-advisories.
  - Custom `AdvancedMarkerElement` pins showing live field temperatures, weather conditions, and coordinates.
  - Multilingual search support: search places in English (`Pune`), Bengali (`পুনে`, `বর্ধমান`, `কলকাতা`), or Hindi (`पुणे`, `बर्धमान`, `कोलकाता`).
- ⛅ **Agro-Weather & Field Advisories**:
  - Live temperature, air moisture, wind speed, pressure, sunrise, and sunset timings.
  - Real-time farming alerts: rain postponement, pesticide drift warnings, heat stress mitigation, and fungal blight forecasts.
  - 4-day satellite-synced agro-climatic forecast.
  - Automatic OpenWeather reverse-geocoding for clicked coordinates and offline fallback simulation engine.
- 🌐 **Multilingual Kisan Experience (English • বাংলা • हिंदी)**:
  - Full UI and data localization across all 12 modules.
  - Protected DOM nodes (`translate="no"` / `notranslate`) ensuring hand-crafted Bengali and Hindi translations and numeric badges are never corrupted by browser auto-translators.
  - Session-persisted weather coordinates and language preferences across browser reloads.
- 🍀 **Plant Disease Diagnosis**:
  - Visual symptom inspection, AI confidence ratings, and ICAR-approved botanical remedies.
- 🌾 **AI Crop Recommendation**:
  - Multi-factor ML predictor based on soil NPK, pH, temperature, humidity, and annual rainfall.
- 🧪 **Fertilizer Dosage Calculator**:
  - NPK deficit calculations with tailored recommendations across 7 fertilizer categories (Urea, DAP, MOP, SSP, etc.).
- 💰 **Yield & Revenue Calculator**:
  - Harvest income projections by crop, state, season, and acreage with MSP benchmarks.
- 🚜 **Land Preparation Guide**:
  - Step-by-step soil tillage, leveling, and organic amendment protocols.
- 🔄 **Crop Rotation Engine**:
  - Multi-season rotation planner preventing soil fatigue and pest cycles.
- 🗓️ **Kisan Crop Calendar**:
  - Regional Kharif, Rabi, and Zaid planting and harvest timetables.
- 📒 **Farm Khata (Ledger)**:
  - Farm financial manager with categorized inputs, sales, and profit-and-loss analytics.
- 🏛️ **Government Agricultural Schemes**:
  - Comprehensive guide to PM-KISAN, PMFBY, Soil Health Card, and state agricultural subsidies.
- 📍 **My Plots (Land Dashboard)**:
  - Farm parcel tracker with real-time health scores and geo-coordinates.

---

## 🏗️ Architecture Overview

AgriHub consists of three modular tiers:

```mermaid
graph TD
    Client["React 19 + Vite Frontend (Port 5173)<br/>Google Maps Platform • Multilingual i18n • Tailwind CSS"]
    Server["Node.js / Express 5 API (Port 5000)<br/>Weather Geocoding • Rotation Engine • Reverse Geo"]
    ML["Python Flask ML Service (Port 5001)<br/>Scikit-Learn Crop Predictor • Disease Detector"]
    Maps["Google Maps Platform<br/>Maps JS API • Places Autocomplete • Advanced Markers"]
    Weather["OpenWeather API<br/>Lat/Lon Weather & 5-Day Forecast"]

    Client -->|HTTP / REST| Server
    Client -->|Places / Map Rendering| Maps
    Server -->|Lat/Lon Coordinates| Weather
    Server -->|Prediction Queries| ML
```

1. **Frontend (`client/`)**: Single-page application built with React 19, Vite, Tailwind CSS, Lucide icons, `@vis.gl/react-google-maps`, and LanguageContext for English/Bengali/Hindi switching.
2. **Backend API (`server/`)**: Express 5 server featuring 150+ Indian agricultural hubs geospatial database, bilingual transliteration dictionaries, OpenWeather integration, and procedural agro-climatic fallbacks.
3. **ML Microservice (`ml_service/`)**: Flask microservice (port 5001) running Scikit-Learn models trained on multi-parameter agricultural datasets (NPK, pH, temperature, humidity, rainfall).

---

## 🚀 Quick Start (Local Development)

### 1. Prerequisites
- **Node.js**: v18.0 or higher
- **Python**: v3.9 or higher with `pip`
- **Git**: Installed and configured

### 2. Clone and Install Dependencies
```bash
git clone https://github.com/JNayak670/AgriHub.git
cd AgriHub

# Install root, client, and server dependencies in one command
npm run install:all

# Install Python ML dependencies
python -m pip install -r ml_service/requirements.txt
```

### 3. Environment Variables Configuration

#### Backend (`server/.env`):
Create `server/.env` (or copy from `server/.env.example`):
```env
PORT=5000
FLASK_URL=http://127.0.0.1:5001
OPENWEATHER_API_KEY=your_openweather_api_key_here
```
*(If `OPENWEATHER_API_KEY` is not provided, AgriHub runs seamlessly using its built-in Agro-Climatic Simulation Engine).*

#### Frontend (`client/.env`):
Create `client/.env` (or copy from `client/.env.example`):
```env
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```
*(If `VITE_GOOGLE_MAPS_API_KEY` is omitted, the weather dashboard gracefully renders an interactive embedded Google Map with offline Indian hubs autocomplete).*

### 4. Start All Services Concurrently
```bash
# Run frontend, backend, and ML services simultaneously
npm run dev

# On Windows systems, you can also run:
start_all.bat
```

Services will be accessible at:
- **Frontend App**: `http://localhost:5173`
- **Node.js API Server**: `http://localhost:5000`
- **Python ML Microservice**: `http://127.0.0.1:5001`

---

## 🗺️ Google Maps Platform Setup

AgriHub leverages the Google Maps Platform for precision agro-weather pinpointing:

1. Visit the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a project and enable:
   - **Maps JavaScript API**
   - **Places API** (or Places API New)
   - **Geocoding API**
3. Create an API Key under **APIs & Services > Credentials**.
4. In [client/.env](client/.env), set:
   ```env
   VITE_GOOGLE_MAPS_API_KEY=AIzaSy...
   ```
5. *(Recommended for Production)*: Restrict the API key to your deployment HTTP referrers (e.g. `https://your-domain.vercel.app/*`).

---

## 🌐 Production Deployment Guide

### Option 1: Static Frontend + Cloud Backend (Recommended)

#### 1. Frontend (Vercel / Netlify / Cloudflare Pages)
- **Root Directory**: `client`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**:
  - `VITE_API_URL`: URL of your backend (e.g., `https://agrihub-api.onrender.com`)
  - `VITE_GOOGLE_MAPS_API_KEY`: Your Google Maps API Key

#### 2. Backend (Render / Railway / Fly.io / Heroku)
- **Root Directory**: `server`
- **Build Command**: `npm install`
- **Start Command**: `node server.js`
- **Environment Variables**:
  - `PORT`: `5000` (or assigned by host)
  - `FLASK_URL`: URL of your deployed Python ML service
  - `OPENWEATHER_API_KEY`: Your OpenWeather API key

#### 3. Python ML Microservice (Render / Railway)
- **Root Directory**: `ml_service`
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `python app.py`

---

## 🧪 Testing & Verification

```bash
# Build the frontend production bundle
npm run build --prefix client

# Verify server health
curl http://localhost:5000/api/health

# Test multilingual weather geocoding
curl "http://localhost:5000/api/weather?city=Pune"
curl "http://localhost:5000/api/weather?city=পুনে"
curl "http://localhost:5000/api/weather?city=দিল্লি"
```

---

## 📄 License & Attribution

- **License**: Distributed under the MIT License.
- **Google Maps Platform**: Integration uses standard Google Maps Platform client libraries. See [Google Maps Platform Terms of Service](https://cloud.google.com/maps-platform/terms?utm_campaign=gmp_git_agentskills_v1).
- **Icons**: [Lucide React](https://lucide.dev/).
- **Agronomic Standards**: ICAR (Indian Council of Agricultural Research) agronomy guidelines and Indian State Agricultural Board advisories.
