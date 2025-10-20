// Production-ready logging utility
const log = {
  info: (message, data = null) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`ℹ️  ${message}`, data ? data : '');
    } else {
      // In production, you might want to use a proper logging service
      console.log(`[${new Date().toISOString()}] INFO: ${message}`);
    }
  },
  
  error: (message, error = null) => {
    if (process.env.NODE_ENV === 'development') {
      console.error(`❌ ${message}`, error ? error : '');
    } else {
      // In production, you might want to use error tracking (e.g., Sentry)
      console.error(`[${new Date().toISOString()}] ERROR: ${message}`);
      if (error) {
        console.error(`[${new Date().toISOString()}] STACK: ${error.stack}`);
      }
    }
  },
  
  warn: (message, data = null) => {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`⚠️  ${message}`, data ? data : '');
    } else {
      console.warn(`[${new Date().toISOString()}] WARN: ${message}`);
    }
  }
};

module.exports = log;