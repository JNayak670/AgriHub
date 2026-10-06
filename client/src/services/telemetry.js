const API_HOST = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ? import.meta.env.VITE_API_URL.replace(/\/$/, '') : 'http://localhost:5000';
const TELEMETRY_ENDPOINT = `${API_HOST}/api/telemetry/event`;

// Cache recent events to prevent flood / duplicate loops
const recentEvents = new Set();

const emitConsoleLog = (category, title, data) => {
  const timestamp = new Date().toLocaleTimeString();
  const styleTag = 'background: #0284c7; color: white; font-weight: bold; border-radius: 4px; padding: 2px 6px;';
  const styleTitle = 'color: #0369a1; font-weight: bold;';
  
  if (data && Object.keys(data).length > 0) {
    console.log(`%c[FRONTEND EVENT]%c ${timestamp} • ${title}`, styleTag, styleTitle, data);
  } else {
    console.log(`%c[FRONTEND EVENT]%c ${timestamp} • ${title}`, styleTag, styleTitle);
  }
};

const sendBeacon = async (payload) => {
  // Primary telemetry path: fetch with client authorization header and keepalive
  try {
    await fetch(TELEMETRY_ENDPOINT, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'x-agrihub-client': 'portal-web'
      },
      body: JSON.stringify(payload),
      keepalive: true
    });
    return;
  } catch {
    // Fallback path below if fetch is blocked or page is unloading
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      navigator.sendBeacon(TELEMETRY_ENDPOINT, blob);
    }
  } catch {
    // Server might be offline or initializing - ignore silently on client
  }
};

export const telemetry = {
  // Generic tracker
  track: (eventType, title, data = null) => {
    const key = `${eventType}_${title}_${JSON.stringify(data || {})}`;
    if (recentEvents.has(key)) return;
    recentEvents.add(key);
    setTimeout(() => recentEvents.delete(key), 500);

    // 1. Log in browser console
    emitConsoleLog(eventType, title, data);

    // 2. Dispatch to terminal via backend server
    sendBeacon({
      eventType,
      title,
      data,
      timestamp: new Date().toISOString()
    });
  },

  // 1. Navigation tracking
  trackNavigation: (tabName, fromTab = null) => {
    telemetry.track('NAVIGATION', `🧭 Switched View to "${tabName}"`, {
      tab: tabName,
      previousTab: fromTab || 'initial'
    });
  },

  // 2. Form & AI Prediction actions
  trackPrediction: (modelName, inputs, result = null) => {
    telemetry.track('AI_PREDICTION', `🌾 ML ${modelName} Triggered`, {
      inputs,
      result: result || 'In-Progress...'
    });
  },

  // 3. User interaction actions
  trackAction: (actionName, details = {}) => {
    telemetry.track('USER_ACTION', `⚡ ${actionName}`, details);
  },

  // 4. Data storage actions (Khata / Plots)
  trackStorage: (collection, action, itemSummary) => {
    telemetry.track('LOCAL_STORAGE', `💾 ${collection} [${action.toUpperCase()}]`, itemSummary);
  },

  // 5. Error telemetry
  trackError: (context, error) => {
    telemetry.track('FRONTEND_ERROR', `⚠️ ${context}`, {
      message: error?.message || String(error)
    });
  }
};
