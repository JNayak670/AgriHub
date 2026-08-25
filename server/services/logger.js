// server/services/logger.js

// ANSI Color Codes
const C = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  italic: '\x1b[3m',
  underline: '\x1b[4m',

  // Foreground
  black: '\x1b[30m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  gray: '\x1b[90m',
  brightGreen: '\x1b[92m',
  brightYellow: '\x1b[93m',
  brightCyan: '\x1b[96m',
  brightWhite: '\x1b[97m',

  // Background
  bgBlack: '\x1b[40m',
  bgRed: '\x1b[41m',
  bgGreen: '\x1b[42m',
  bgYellow: '\x1b[43m',
  bgBlue: '\x1b[44m',
  bgMagenta: '\x1b[45m',
  bgCyan: '\x1b[46m',
  bgWhite: '\x1b[47m',
};

const getTimestamp = () => {
  const d = new Date();
  return d.toTimeString().split(' ')[0] + '.' + String(d.getMilliseconds()).padStart(3, '0');
};

const formatDetails = (details) => {
  if (!details) return '';
  if (typeof details === 'string') return details;
  try {
    return JSON.stringify(details);
  } catch {
    return String(details);
  }
};

export const logger = {
  // 1. Frontend Telemetry Event
  frontend: (eventType, title, data = null) => {
    const time = `${C.gray}${getTimestamp()}${C.reset}`;
    const tag = `${C.bgCyan}${C.black}${C.bold} FRONTEND ${C.reset}`;
    const event = `${C.brightCyan}${C.bold}${title || eventType}${C.reset}`;
    let extra = '';
    if (data && Object.keys(data).length > 0) {
      extra = ` ${C.dim}➜ ${formatDetails(data)}${C.reset}`;
    }
    console.log(`${tag} ${time} ${event}${extra}`);
  },

  // 2. Backend Core Event
  backend: (action, details = null) => {
    const time = `${C.gray}${getTimestamp()}${C.reset}`;
    const tag = `${C.bgGreen}${C.black}${C.bold} BACKEND ${C.reset}`;
    const act = `${C.brightGreen}${C.bold}${action}${C.reset}`;
    let extra = '';
    if (details) {
      extra = ` ${C.dim}➜ ${formatDetails(details)}${C.reset}`;
    }
    console.log(`${tag} ${time} ${act}${extra}`);
  },

  // 3. ML Bridge Event
  ml: (action, details = null) => {
    const time = `${C.gray}${getTimestamp()}${C.reset}`;
    const tag = `${C.bgMagenta}${C.white}${C.bold} ML_BRIDGE ${C.reset}`;
    const act = `${C.magenta}${C.bold}${action}${C.reset}`;
    let extra = '';
    if (details) {
      extra = ` ${C.dim}➜ ${formatDetails(details)}${C.reset}`;
    }
    console.log(`${tag} ${time} ${act}${extra}`);
  },

  // 4. Database / Storage Event
  db: (action, details = null) => {
    const time = `${C.gray}${getTimestamp()}${C.reset}`;
    const tag = `${C.bgYellow}${C.black}${C.bold} DATABASE ${C.reset}`;
    const act = `${C.yellow}${C.bold}${action}${C.reset}`;
    let extra = '';
    if (details) {
      extra = ` ${C.dim}➜ ${formatDetails(details)}${C.reset}`;
    }
    console.log(`${tag} ${time} ${act}${extra}`);
  },

  // 5. Weather Event
  weather: (action, details = null) => {
    const time = `${C.gray}${getTimestamp()}${C.reset}`;
    const tag = `${C.bgBlue}${C.white}${C.bold} WEATHER ${C.reset}`;
    const act = `${C.blue}${C.bold}${action}${C.reset}`;
    let extra = '';
    if (details) {
      extra = ` ${C.dim}➜ ${formatDetails(details)}${C.reset}`;
    }
    console.log(`${tag} ${time} ${act}${extra}`);
  },

  // 6. Advisory Event
  advisory: (action, details = null) => {
    const time = `${C.gray}${getTimestamp()}${C.reset}`;
    const tag = `${C.bgGreen}${C.black}${C.bold} ADVISORY ${C.reset}`;
    const act = `${C.brightGreen}${C.bold}${action}${C.reset}`;
    let extra = '';
    if (details) {
      extra = ` ${C.dim}➜ ${formatDetails(details)}${C.reset}`;
    }
    console.log(`${tag} ${time} ${act}${extra}`);
  },

  // 7. Error / Warning Logger
  warn: (action, message) => {
    const time = `${C.gray}${getTimestamp()}${C.reset}`;
    const tag = `${C.bgYellow}${C.black}${C.bold} WARNING ${C.reset}`;
    console.log(`${tag} ${time} ${C.yellow}${action}${C.reset} ${C.dim}${message || ''}${C.reset}`);
  },

  error: (action, err) => {
    const time = `${C.gray}${getTimestamp()}${C.reset}`;
    const tag = `${C.bgRed}${C.white}${C.bold} ERROR ${C.reset}`;
    const errMsg = err?.message || formatDetails(err);
    console.log(`${tag} ${time} ${C.red}${C.bold}${action}${C.reset} ${C.red}${errMsg}${C.reset}`);
  },

  // 8. HTTP Request/Response Middleware
  httpMiddleware: (req, res, next) => {
    const start = Date.now();
    const { method, originalUrl } = req;

    res.on('finish', () => {
      const duration = Date.now() - start;
      const statusCode = res.statusCode;

      let statusColor = C.green;
      if (statusCode >= 500) statusColor = C.red;
      else if (statusCode >= 400) statusColor = C.yellow;
      else if (statusCode >= 300) statusColor = C.cyan;

      // Don't duplicate /api/telemetry requests
      if (originalUrl.startsWith('/api/telemetry') || originalUrl.startsWith('/api/events')) {
        return;
      }

      const time = `${C.gray}${getTimestamp()}${C.reset}`;
      const tag = `${C.bgGreen}${C.black}${C.bold} API_REQ ${C.reset}`;
      const methodColor = method === 'GET' ? C.cyan : method === 'POST' ? C.brightGreen : method === 'DELETE' ? C.red : C.yellow;
      const statusText = `${statusColor}${C.bold}${statusCode}${C.reset}`;
      const durationText = `${C.dim}(${duration}ms)${C.reset}`;

      console.log(`${tag} ${time} ${methodColor}${C.bold}${method}${C.reset} ${originalUrl} -> ${statusText} ${durationText}`);
    });

    next();
  }
};
